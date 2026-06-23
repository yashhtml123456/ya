 let x = document.getElementById("a");
    x.addEventListener(
        "click",
        () => {
            navigator.geolocation.watchPosition(
                (position) => {
                    let x = position.coords.latitude;
                    let y = position.coords.longitude;
                    let z = position.coords.accuracy;
                    let d = position.coords.speed;
                    let s = position.coords.heading;
                    let n = document.getElementById("x");
                    console.log(x);
                    console.log(y);
                    console.log(z);
                    console.log(d);

                    n.innerHTML = `langitude:${x} <br> latitude:${y} <br> accuracy:${z} <br> speed:${d} <br> heading:${s}`;
                },
                () => {
                                       let n = document.getElementById("x");
                                       n.innerText = "error";

                },
                {
                    enableHighAccuracy: true,
                    maximumAge: 0,
                    timeout: 10000
                }
            )
        }

    )
