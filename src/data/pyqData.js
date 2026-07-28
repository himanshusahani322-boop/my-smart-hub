
export const pyqData = (() => {
  const placeholderUrl = "http://example.com/pyq";

  const btechSemesters = {
    1: placeholderUrl, 2: placeholderUrl, 3: placeholderUrl, 4: placeholderUrl,
    5: placeholderUrl, 6: placeholderUrl, 7: placeholderUrl, 8: placeholderUrl
  };

  const universityList = {
    "rgpv": { name: "RGPV – Madhya Pradesh", courses: { btech: { name: "B.Tech", semesters: btechSemesters } } },
    "aktu": { name: "AKTU – Uttar Pradesh", courses: { btech: { name: "B.Tech", semesters: btechSemesters } } },
    "vtu": { name: "VTU – Karnataka", courses: { btech: { name: "B.Tech", semesters: btechSemesters } } },
    "jntuh": { name: "JNTU Hyderabad", courses: { btech: { name: "B.Tech", semesters: btechSemesters } } },
    "jntuk": { name: "JNTU Kakinada", courses: { btech: { name: "B.Tech", semesters: btechSemesters } } },
    "jntua": { name: "JNTU Anantapur", courses: { btech: { name: "B.Tech", semesters: btechSemesters } } },
    "rtu": { name: "RTU – Rajasthan", courses: { btech: { name: "B.Tech", semesters: btechSemesters } } },
    "bput": { name: "BPUT – Odisha", courses: { btech: { name: "B.Tech", semesters: btechSemesters } } },
    "csvtu": { name: "CSVTU – Chhattisgarh", courses: { btech: { name: "B.Tech", semesters: btechSemesters } } },
    "hptu": { name: "HPTU – Himachal Pradesh", courses: { btech: { name: "B.Tech", semesters: btechSemesters } } },
    "ikgptu": { name: "IKGPTU – Punjab", courses: { btech: { name: "B.Tech", semesters: btechSemesters } } },
    "utu": { name: "UTU – Uttarakhand", courses: { btech: { name: "B.Tech", semesters: btechSemesters } } },
    "ktu": { name: "KTU (APJ Abdul Kalam Technological University) – Kerala", courses: { btech: { name: "B.Tech", semesters: btechSemesters } } },
    "hbtu": { name: "HBTU – Uttar Pradesh", courses: { btech: { name: "B.Tech", semesters: btechSemesters } } },
    "dbatu": { name: "DBATU – Maharashtra", courses: { btech: { name: "B.Tech", semesters: btechSemesters } } },
    "anna-university": { name: "Anna University – Tamil Nadu", courses: { btech: { name: "B.Tech", semesters: btechSemesters } } }
  };

  const branches = [
    "cse",
    "electrical",
    "electronics",
    "mechanical",
    "civil"
  ];

  const data = {};
  branches.forEach(branch => {
    data[branch] = universityList;
  });

  return data;
})();
