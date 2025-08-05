#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

class TechChecklistAnalyzer {
  constructor() {
    this.requirements = {
      functionality: [
        'Greeting in English by default',
        'Five language buttons',
        'Spanish, Haitian Creole, and Portuguese buttons',
        'Language translation on click',
        'Two font size buttons',
        'Font size changes on click'
      ],
      reactFundamentals: [
        'PascalCase component names',
        'Props destructuring in child components',
        'useState for state management'
      ],
      miscellaneous: [
        'Vite project setup',
        'Three separate components (SizeButtons, Greeting, LanguageButtons)',
        'No vanilla DOM methods used'
      ],
      bonus: [
        'Components directory structure',
        'Extra CSS styling'
      ]
    };
    
    this.results = {
      functionality: [],
      reactFundamentals: [],
      miscellaneous: [],
      bonus: []
    };
  }

  analyzeProject(projectPath) {
    console.log('🔍 Analyzing Multilingual Lab Project...\n');
    
    this.checkFileStructure(projectPath);
    this.checkCodeQuality(projectPath);
    this.checkComponentStructure(projectPath);
    
    this.generateReport();
  }

  checkFileStructure(projectPath) {
    console.log('📁 Checking file structure...');
    
    // Check for Vite setup
    const packageJsonPath = path.join(projectPath, 'package.json');
    if (fs.existsSync(packageJsonPath)) {
      try {
        const packageJson = JSON.parse(fs.readFileSync(packageJsonPath, 'utf8'));
        if (packageJson.devDependencies?.vite) {
          this.markRequirement('miscellaneous', 'Vite project setup', true);
        } else {
          this.markRequirement('miscellaneous', 'Vite project setup', false);
        }
      } catch (error) {
        this.markRequirement('miscellaneous', 'Vite project setup', false);
      }
    } else {
      this.markRequirement('miscellaneous', 'Vite project setup', false);
    }

    // Check for components directory
    const componentsDir = path.join(projectPath, 'src', 'components');
    if (fs.existsSync(componentsDir)) {
      this.markRequirement('bonus', 'Components directory structure', true);
      
      // Check for individual component files
      const componentFiles = fs.readdirSync(componentsDir);
      const hasSizeButtons = componentFiles.some(file => /sizebuttons/i.test(file));
      const hasGreeting = componentFiles.some(file => /greeting/i.test(file));
      const hasLanguageButtons = componentFiles.some(file => /languagebuttons/i.test(file));
      
      if (hasSizeButtons && hasGreeting && hasLanguageButtons) {
        this.markRequirement('miscellaneous', 'Three separate components (SizeButtons, Greeting, LanguageButtons)', true);
      } else {
        this.markRequirement('miscellaneous', 'Three separate components (SizeButtons, Greeting, LanguageButtons)', false);
      }
    } else {
      this.markRequirement('bonus', 'Components directory structure', false);
      this.markRequirement('miscellaneous', 'Three separate components (SizeButtons, Greeting, LanguageButtons)', false);
    }
  }

  checkCodeQuality(projectPath) {
    console.log('💻 Checking code quality...');
    
    const srcPath = path.join(projectPath, 'src');
    if (!fs.existsSync(srcPath)) {
      console.log('❌ No src directory found');
      return;
    }

    this.scanDirectory(srcPath);
  }

  scanDirectory(dirPath) {
    const files = fs.readdirSync(dirPath);
    
    files.forEach(file => {
      const filePath = path.join(dirPath, file);
      const stat = fs.statSync(filePath);
      
      if (stat.isDirectory()) {
        this.scanDirectory(filePath);
      } else if (file.endsWith('.jsx') || file.endsWith('.js')) {
        this.analyzeFile(filePath);
      }
    });
  }

  analyzeFile(filePath) {
    try {
      const content = fs.readFileSync(filePath, 'utf8');
      
      // Check for PascalCase component names
      const componentMatches = content.match(/const\s+([A-Z][a-zA-Z]*)\s*=/g);
      if (componentMatches) {
        this.markRequirement('reactFundamentals', 'PascalCase component names', true);
      }
      
      // Check for useState
      if (content.includes('useState')) {
        this.markRequirement('reactFundamentals', 'useState for state management', true);
      }
      
      // Check for destructuring
      if (content.includes('{') && content.includes('}') && content.includes('props')) {
        this.markRequirement('reactFundamentals', 'Props destructuring in child components', true);
      }
      
      // Check for vanilla DOM methods
      if (content.includes('document.querySelector') || 
          content.includes('document.getElementById') || 
          content.includes('document.createElement')) {
        this.markRequirement('miscellaneous', 'No vanilla DOM methods used', false);
      }
      
      // Check for CSS styling
      if (content.includes('style=') || content.includes('className=') || content.includes('css')) {
        this.markRequirement('bonus', 'Extra CSS styling', true);
      }
      
    } catch (error) {
      console.log(`❌ Error reading file ${filePath}:`, error.message);
    }
  }

  markRequirement(category, requirement, met) {
    if (!this.results[category]) {
      this.results[category] = [];
    }
    
    const existingIndex = this.results[category].findIndex(r => r.requirement === requirement);
    if (existingIndex >= 0) {
      this.results[category][existingIndex].met = met;
    } else {
      this.results[category].push({ requirement, met });
    }
  }

  generateReport() {
    console.log('\n📊 TECH CHECKLIST ANALYSIS REPORT\n');
    console.log('=' .repeat(50));
    
    let totalRequirements = 0;
    let metRequirements = 0;
    
    Object.keys(this.requirements).forEach(category => {
      console.log(`\n${category.toUpperCase()}:`);
      console.log('-'.repeat(category.length + 1));
      
      this.requirements[category].forEach(req => {
        const result = this.results[category]?.find(r => r.requirement === req);
        const status = result?.met ? '✅' : '❌';
        console.log(`${status} ${req}`);
        
        totalRequirements++;
        if (result?.met) metRequirements++;
      });
    });
    
    const percentage = Math.round((metRequirements / totalRequirements) * 100);
    console.log('\n' + '='.repeat(50));
    console.log(`📈 OVERALL SCORE: ${metRequirements}/${totalRequirements} (${percentage}%)`);
    
    if (percentage >= 75) {
      console.log('🎉 CONGRATULATIONS! You meet the minimum requirement of 75%!');
    } else {
      console.log('⚠️  You need to meet at least 75% of requirements to pass.');
    }
    
    console.log('\n💡 TIPS:');
    console.log('- Run the integration tests to verify functionality');
    console.log('- Check your component structure and naming conventions');
    console.log('- Ensure you\'re using React patterns, not vanilla DOM methods');
  }
}

// Run the analyzer if this file is executed directly
if (require.main === module) {
  const projectPath = process.argv[2] || '.';
  const analyzer = new TechChecklistAnalyzer();
  analyzer.analyzeProject(projectPath);
}

module.exports = TechChecklistAnalyzer; 