
document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('loan-form');
    const resultTextMonthly = document.getElementById('result-text-monthly');
    const resultTextTotal = document.getElementById('result-text-total');

    document.getElementById('loan-form').addEventListener('submit', function(e) {
        e.preventDefault();
        const pinjaman = parseInt(document.getElementById('pinjaman').value);
        const waktu = parseInt( document.getElementById('waktu-bulan').value);
        let bunga = 0.03;

        bunga = bunga / 12;

        const totalBunga = pinjaman * ((bunga * (1+bunga)**waktu)/(((1+bunga)**(waktu))-1));
        
        document.getElementById('result').style.display = 'flex';

        resultTextMonthly.textContent = totalBunga.toLocaleString('id-ID', { style: 'currency', currency: 'IDR' });
        resultTextTotal.textContent = (totalBunga * waktu).toLocaleString('id-ID', { style: 'currency', currency: 'IDR'});

    });
    
    // resultText.textContent = 'Rp. 120,00';
});

// const pinjaman = 12000000;
// const waktu = 6;
// const bunga = 0.03 /12;

// let calc1 = 1 + bunga;
// calc1 = calc1 ** waktu;

// let calc2 = calc1 - 1;

// calc1 = calc1 * bunga;

// let calc3 = calc1 / calc2;

// let cc = Math.pow((1 + bunga), waktu);
// let cc2 = cc - 1;
// cc = cc * bunga;
// let cc3 = cc / cc2;

// const tesss = pinjaman * cc3;
// console.log(tesss);




// const total = pinjaman * calc3;


// const totalBunga = total*waktu;
// const totalBunga = pinjaman * ((bunga * (1+bunga)**waktu)/(((1+bunga)**(waktu))-1));
// console.log(total totalBunga);


// var tes = 1000000

// console.log(tes.toLocaleString('id-ID', { style: 'currency', currency: 'IDR' }));