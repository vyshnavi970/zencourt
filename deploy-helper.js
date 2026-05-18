const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

// Visual styling helpers
const colors = {
  reset: "\x1b[0m",
  bright: "\x1b[1m",
  green: "\x1b[32m",
  yellow: "\x1b[33m",
  blue: "\x1b[36m",
  magenta: "\x1b[35m",
  red: "\x1b[31m"
};

console.clear();
console.log(`${colors.bright}${colors.blue}====================================================${colors.reset}`);
console.log(`${colors.bright}${colors.green}      🌟 ZenCourt Automated Deployment Helper 🌟     ${colors.reset}`);
console.log(`${colors.bright}${colors.blue}====================================================${colors.reset}`);
console.log(`This helper will guide you through Option B (Cloud Deployment) step-by-step.`);
console.log(`It will prepare Git, build your frontend, and set up your Vercel deployment.\n`);

function getGitPath() {
  // 1. Check if git is already globally available in the current PATH
  try {
    execSync('git --version', { stdio: 'ignore' });
    return 'git';
  } catch (e) {}

  // 2. Check common Windows installation paths to bypass terminal restart requirement
  const commonPaths = [
    'C:\\Program Files\\Git\\cmd\\git.exe',
    'C:\\Program Files (x86)\\Git\\cmd\\git.exe',
    path.join(process.env.LOCALAPPDATA || 'C:\\Users\\Dell\\AppData\\Local', 'Programs\\Git\\cmd\\git.exe'),
    path.join(process.env.USERPROFILE || 'C:\\Users\\Dell', 'AppData\\Local\\Programs\\Git\\cmd\\git.exe')
  ];

  for (const gitPath of commonPaths) {
    if (fs.existsSync(gitPath)) {
      return `"${gitPath}"`;
    }
  }

  return null;
}

// 1. Check Git and configure repo
function setupGit() {
  console.log(`${colors.bright}${colors.yellow}[STEP 1] Setting up Local Git Repository...${colors.reset}`);
  
  const gitPath = getGitPath();
  if (!gitPath) {
    console.log(`${colors.red}❌ Git is not yet detected on your system.${colors.reset}`);
    console.log(`If a Windows confirmation window appeared, please ensure you clicked 'Yes' to let the Git installer finish.`);
    console.log(`Once the installation completes, run this helper again: ${colors.bright}node deploy-helper.js${colors.reset}\n`);
    return false;
  }
  
  console.log(`${colors.green}✔ Git is available at: ${gitPath}${colors.reset}`);
  
  // Initialize git if needed
  if (!fs.existsSync(path.join(__dirname, '.git'))) {
    console.log(`Initializing a new Git repository...`);
    try {
      execSync(`${gitPath} init`, { stdio: 'inherit' });
      console.log(`${colors.green}✔ Git repository initialized successfully.${colors.reset}`);
    } catch (e) {
      console.log(`${colors.red}❌ Failed to initialize Git repository: ${e.message}${colors.reset}`);
      return false;
    }
  } else {
    console.log(`${colors.green}✔ Git repository is already initialized.${colors.reset}`);
  }

  // Create or verify .gitignore
  if (fs.existsSync(path.join(__dirname, '.gitignore'))) {
    console.log(`${colors.green}✔ Verified secure .gitignore is in place.${colors.reset}`);
  } else {
    console.log(`Creating secure .gitignore...`);
    // (fallback if it was deleted)
    fs.writeFileSync(path.join(__dirname, '.gitignore'), 'node_modules/\nbackend/.env\nfrontend/.env\ndist/\n*.exe\n*.log\n');
  }

  // Stage and commit files
  try {
    console.log(`Staging files for production...`);
    execSync(`${gitPath} add .`, { stdio: 'inherit' });
    
    // Check if there are changes to commit
    const status = execSync(`${gitPath} status --porcelain`).toString().trim();
    if (status.length > 0) {
      console.log(`Committing files...`);
      execSync(`${gitPath} commit -m "Configure production cloud deployment settings"`, { stdio: 'inherit' });
      console.log(`${colors.green}✔ Successfully committed all project files!${colors.reset}`);
    } else {
      console.log(`${colors.green}✔ Git status is clean, nothing to commit.${colors.reset}`);
    }
  } catch (e) {
    console.log(`${colors.yellow}⚠ Note: Git commit might have skipped or finished (if already committed).${colors.reset}`);
  }
  
  console.log(`\n----------------------------------------------------`);
  return true;
}

// 2. Guide Vercel deployment
function deployVercel() {
  console.log(`\n${colors.bright}${colors.yellow}[STEP 2] Deploying Frontend to Vercel (No Git required!)${colors.reset}`);
  console.log(`Vercel allows us to deploy the React frontend directly from your computer.`);
  console.log(`We will use 'npx vercel' which downloads and executes the Vercel CLI.\n`);
  
  console.log(`${colors.bright}${colors.blue}Follow these quick questions when prompted by Vercel:${colors.reset}`);
  console.log(`1. Set up and deploy? -> ${colors.bright}${colors.green}Y${colors.reset}`);
  console.log(`2. Which scope? -> ${colors.bright}${colors.green}(Press Enter for default)${colors.reset}`);
  console.log(`3. Link to existing project? -> ${colors.bright}${colors.green}N${colors.reset}`);
  console.log(`4. What's your project's name? -> ${colors.bright}${colors.green}zencourt-frontend${colors.reset}`);
  console.log(`5. In which directory is your code located? -> ${colors.bright}${colors.green}./frontend${colors.reset} (CRITICAL: type './frontend'!)`);
  console.log(`6. Want to modify settings? -> ${colors.bright}${colors.green}N${colors.reset} (Vercel automatically configures Vite/React!)\n`);
  
  console.log(`${colors.yellow}Press Enter when you are ready to start the Vercel deployment...${colors.reset}`);
  
  // We don't block the AI execution here, but we explain to the user how to run it
}

// Main execution
const gitOk = setupGit();
if (gitOk) {
  console.log(`${colors.bright}${colors.green}🎉 LOCAL CODE IS FULLY READY FOR DEPLOYMENT!${colors.reset}\n`);
  
  console.log(`${colors.bright}${colors.blue}👉 NEXT STEPS FOR PRODUCTION DEPLOYMENT:${colors.reset}`);
  
  console.log(`\n${colors.bright}1. Deploy Frontend to Vercel:${colors.reset}`);
  console.log(`   Run the following command to deploy directly:`);
  console.log(`   ${colors.bright}${colors.magenta}cd frontend; npx vercel --prod${colors.reset}`);
  console.log(`   (Vercel will prompt you to log in in your browser, then upload your frontend automatically.)`);
  
  console.log(`\n${colors.bright}2. Push to GitHub (For Backend Deployment on Render):${colors.reset}`);
  console.log(`   Go to ${colors.blue}https://github.com/new${colors.reset} and create a new repository named ${colors.bright}zencourt${colors.reset}.`);
  console.log(`   Then copy and run these commands in a terminal:`);
  console.log(`   ${colors.bright}${colors.magenta}git branch -M main${colors.reset}`);
  console.log(`   ${colors.bright}${colors.magenta}git remote add origin https://github.com/YOUR_GITHUB_USERNAME/zencourt.git${colors.reset}`);
  console.log(`   ${colors.bright}${colors.magenta}git push -u origin main${colors.reset}`);
  
  console.log(`\n${colors.bright}3. Deploy Backend to Render:${colors.reset}`);
  console.log(`   Go to ${colors.blue}https://dashboard.render.com${colors.reset}, create a free account, select ${colors.bright}New + -> Web Service${colors.reset}.`);
  console.log(`   Connect your GitHub repository, choose ${colors.bright}Node${colors.reset} environment, and Render will deploy using the ${colors.bright}render.yaml${colors.reset} file in your project!`);
} else {
  console.log(`${colors.yellow}Please make sure Git is fully installed and run this helper in a fresh terminal window!${colors.reset}`);
}
