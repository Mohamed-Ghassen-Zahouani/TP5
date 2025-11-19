
const fs = require('fs');

fs.readFile('texte.txt', 'utf8', (err, data) => {
    if (err) {
        console.error('Erreur de lecture :', err);
        return;
    }
    console.log('Contenu du fichier :', data);
});
