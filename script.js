function openEnvelope(){
    document.getElementById("envelopeScreen").style.display = "none";
    document.getElementById("main").classList.remove("hidden");

    startHearts();
}

/* TYPEWRITER */
function typeWriter(el, text, speed){
    let i = 0;
    el.innerHTML = "";

    function typing(){
        if(i < text.length){
            el.innerHTML += text.charAt(i);
            i++;
            setTimeout(typing, speed);
        }
    }
    typing();
}

/* MAIN LETTER */
function startLetter(){

    let name = document.getElementById("userName").value;
    let box = document.getElementById("message");
    let music = document.getElementById("music");

    if(name.trim() === ""){
        alert("Please enter Mom's name 💖");
        return;
    }

    music.volume = 0;
    music.play();

    // smooth fade in
    let fade = setInterval(() => {
        if(music.volume < 0.4){
            music.volume += 0.05;
        } else {
            clearInterval(fade);
        }
    }, 200);

    box.style.display = "block";

    let letter =
`Dear Mom ${name} 💖

🌸 Happy Mother's Day 🌸

Mom… it’s me, your child.

I don’t always say this out loud, but I need you to know something very important today…

I love you so much ❤️

You are the first person I think about when I wake up,
and the last person I think about before I sleep.

Sometimes I act like I don’t notice all the things you do,
but I do… I see everything.

I see how hard you work just to make life better for me.
I see the tired days you still smile through.
I see the sacrifices you never talk about.

And I just want to say thank you… from my heart 💖

Mom, you are my comfort when I feel stressed.
You are my strength when I feel weak.
You are my peace when everything feels confusing.

If I ever become successful in life,
it will be because of you.

If I ever become kind,
it will be because I learned it from you.

If I ever become strong,
it will be because you never gave up on me.

I may not always express it well,
but I am truly grateful to have you as my mother.

You are not just my mom…
you are my home 🏡❤️

I hope today you feel loved, appreciated, and happy,
because you deserve more than I could ever give you.

Happy Mother’s Day, Mom 🌸

I love you forever 💕`;

    typeWriter(box, letter, 25);
}

/* FLOATING HEARTS */
function startHearts(){
    setInterval(() => {
        let heart = document.createElement("div");
        heart.classList.add("heart");
        heart.innerHTML = "💖";

        heart.style.left = Math.random() * 100 + "vw";
        heart.style.fontSize = (15 + Math.random() * 20) + "px";

        document.body.appendChild(heart);

        setTimeout(() => heart.remove(), 5000);
    }, 300);
}

/* PWA */
if("serviceWorker" in navigator){
    navigator.serviceWorker.register("service-worker.js");
}