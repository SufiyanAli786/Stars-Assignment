let lines = 20;
for (let i = 1; i <= lines; i++)
    setTimeout(() => {
    let stars = "";
    for (let j = 1; j <= i; j++) {
        stars += "*";
    }
        console.log(stars);
        }, i * 2000);