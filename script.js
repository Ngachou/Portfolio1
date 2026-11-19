const tauxReussite = (nbreAdmins, nbreInscrit) => {
  if (nbreInscrit <= 0 || nbreAdmins <= 0 || nbreAdmins > nbreInscrit) {
    return 0;
  } else {
    taux = (nbreAdmins / nbreInscrit) * 100;
  }
  return Math.floor(taux);
};
console.log(tauxReussite(0.1, 20), "%");
