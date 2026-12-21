// Our own characters, drawn for the open-bot-avatar engine (100 x 100 box, one outline each).
const make = (id, name, path, x, y, spacing, scale = 1.2) => ({ version: 1, id, name, body: { path }, eyes: { x, y, spacing, scale } });

export const CHARACTERS = {
  owl: make("owl", "Owl", "M20 12Q34 24 50 22Q66 24 80 12Q88 30 86 52Q86 88 50 88Q14 88 14 52Q12 30 20 12Z", 50, 45, 22, 1.3),
  fox: make("fox", "Fox", "M12 12L36 28Q50 22 64 28L88 12L86 50Q82 70 50 90Q18 70 14 50Z", 50, 50, 22),
  ghost: make("ghost", "Ghost", "M16 50C16 26 30 12 50 12S84 26 84 50V86L73 77L61 87L50 77L39 87L27 77L16 86Z", 50, 44, 20, 1.3),
  cloud: make("cloud", "Cloud", "M26 78C12 78 6 68 10 58C12 50 18 47 24 47C22 30 34 20 48 22C58 23 65 30 67 39C80 36 92 46 90 60C89 72 80 78 70 78Z", 46, 56, 18),
  star: make("star", "Star", "M50 8Q56 9 62 30L86 34Q94 38 88 46L72 58L78 82Q78 92 68 88L50 76L32 88Q22 92 22 82L28 58L12 46Q6 38 14 34L38 30Q44 9 50 8Z", 50, 49, 14, 1.1),
  jelly: make("jelly", "Jelly", "M14 52C14 26 30 14 50 14S86 26 86 52C86 62 80 64 74 62Q82 76 74 86Q64 82 64 64Q58 66 56 64Q62 80 50 90Q38 80 44 64Q42 66 36 64Q36 82 26 86Q18 76 26 62C20 64 14 62 14 52Z", 50, 40, 20, 1.3),
  leaf: make("leaf", "Leaf", "M50 8C80 22 90 46 80 68C72 84 60 86 54 84L52 94H46L46 84C34 86 20 78 16 62C10 38 26 20 50 8Z", 49, 52, 18),
};
