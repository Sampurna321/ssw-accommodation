# Tools

Static HTML/CSS/JS. Serve with python -m http.server or open index.html. No compile step to run.
For content edits install python -m pip install fugashi unidic-lite jaconv. On Windows set $env:PYTHONIOENCODING="utf-8" then python build.py. Commit generated data.js.
Use node test.js for structure and ruby checks. Browser tests use python -m pip install playwright and installed Chrome. python preview.py writes two screenshots in the temp folder. python verify.py tests locally. python verify.py https://sampurna321.github.io/ssw-accommodation/ tests a new browser profile against production.
GitHub Pages publishes main root after git push origin main. Check gh api repos/Sampurna321/ssw-accommodation/pages/builds/latest --jq .status.
