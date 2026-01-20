/* =========================================================
   EXCEL DE CONSTRUCCIÓN BASE
   Define el precio base por metro cuadrado
   según el tipo de construcción elegido
========================================================= */

const CONSTRUCCION = {

  /* -----------------------------------------------------
     OBRA GRIS
     Construcción mínima, sin terminaciones
  ----------------------------------------------------- */
  gris: {
    nombre: "Obra gris",
    precioM2: 700
  },

  /* -----------------------------------------------------
     STANDARD
     Vivienda habitable con materiales estándar
  ----------------------------------------------------- */
  standard: {
    nombre: "Standard",
    precioM2: 1100
  },

  /* -----------------------------------------------------
     PREMIUM
     Vivienda de alta gama
  ----------------------------------------------------- */
  premium: {
    nombre: "Premium",
    precioM2: 1600
  }
};
