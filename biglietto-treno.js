const prezzoKm = 0.21;
const scontoOver65 = .60;
const scontoUnder18 = .80;


const kmUtente = parseInt(prompt('Inserisci distanza (in km)'));

const ageUtente = parseInt(prompt(`Inserisci eta' (in anni)`));
// console.log(ageUtente);

calcolaPrezzo();

function calcolaPrezzo() {
    let costo = prezzoKm * kmUtente;
    console.log('costo' + costo);
    if (ageUtente < 18 ) {
        costo *= scontoUnder18
        alert(`sconto minori applicato. Il prezzo del biglietto e' di ${Number(costo).toFixed(2)} €` )
    } else if (ageUtente > 65) {
        costo *= scontoOver65
        alert(`sconto anziani applicato. Il prezzo del biglietto e' di ${Number(costo).toFixed(2)} €`)

    } else{
        alert(`Il costo del biglietto e' di ${Number(costo).toFixed(2)} €`)
    }
}
