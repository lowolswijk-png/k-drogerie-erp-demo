const fs=require('node:fs');fs.mkdirSync('dist',{recursive:true});for(const file of ['index.html','app.js','analytics.js','style.css','logo.svg'])fs.copyFileSync(file,`dist/${file}`);
