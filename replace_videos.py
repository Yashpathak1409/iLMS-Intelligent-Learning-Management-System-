import re

file_path = '/Users/macbook/Desktop/ilms/frontend/src/data/courses.js'
with open(file_path, 'r') as f:
    content = f.read()

video_ids = [
    # Course 2: React & Next.js
    "_w0Ibi4JCQA", "cjIswDCKgu0", "_0TeA02PusA", "V_C0Xz_h1nU", "0yzoAbrjV6k",
    # Course 3: ML
    "ZyhVh-qRZPA", "-ROpuig5CG8", "0B5eIE_1vpU", "J4Wdy0Wc_xQ", "HdlDYng8gGQ",
    # Course 4: UI/UX
    "9qJ51NbsuDI", "jk1T0CdLxwU", "1x_LpED3zGE", "nI0Iomf12p0", "XoZ3-6l18k0",
    # Course 5: Full Stack Web Dev
    "y17RuWUpcgM", "V_Kr9OSfDeU", "L72fhGm1tfE", "DZBGEVgL2eE", "mbsmsi7l3r4",
    # Course 6: Cybersecurity
    "V1y-mbWM3B8", "4t4kWk-2P2Q", "ciNHn38EyRc", "c-13eYm1yqA", "jhXCTbFnK8o"
]

for vid in video_ids:
    content = content.replace("https://www.youtube.com/embed/aircAruvnKk", f"https://www.youtube.com/embed/{vid}", 1)

with open(file_path, 'w') as f:
    f.write(content)

print("Done replacing videos!")
