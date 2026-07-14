//password page

const PASSWORD = "25november";

function checkPassword(){

    const input = document.getElementById("password").value.trim();

    const error = document.querySelector(".error-message");

    if(input === PASSWORD){

        localStorage.setItem("Unlocked","true");

        window.location.href = "reasons.html";

    }else{

        error.textContent = "wrong password 💔";

    }

}

const passwordInput = document.getElementById("password");

if(passwordInput){

    passwordInput.addEventListener("keydown",function(e){

        if(e.key==="Enter"){

            checkPassword();

        }

    });

}


// second page im going insane Hah. 

const reasons = [

"1. I love you for you.",
"2. I love your beautiful smile, you should smile so much more my love" ,
"3. I love how when we first met you made me blush so much from interacting with you, and i still can't forget how good it felt.",
"4. I love your hair, it reminds me of cherry frappe i had some time ago, and i bet it smells even nicer : 3",
"5. I love when you get sleepy and start humming instead, its the cutest thing ever!",
"6.I love how empathetic you are, everything about you is so gentle.",
"7.Your voice. god. dont even get me started how heavenly it sounds.. Im so in love.",
"8. I love you for your beautiful eyes, that i could stare at for hours ^^",
"9. I love you for the way you laugh, its so soft and happy, i wish to hear it all the time",
"10.I love you for your body, i think you look like goddess and i want to kiss you all over your skin, my dear 🥺",
"11.I love your cutie face!! Its very lovely and deserves lots of kisses!!",
"12.I love your hands, i bet they are just as gentle as your soul, my sweet",
"13.I love how thinking about you makes me feel warm!",
"14.Your drawings.. Theyre so beautiful and unique, thats what makes you, you, Iry : 3",
"15.I love you for the food you make for yourself!! Im very proud of you for learning and getting better more and more!!",
"16.I love you for how gentle you are with me, no one has been so gentle with me before..",
"17.I love your style!! I think clothes you get are very cute and pretty, and each one of them fits you perfectly^^",
"18.Your silly head. I love it. And i think it deserves many kisses.",
"19.I love the way you get excited!! Its so lively, and i wish for you to always feeling that way!",
"20.I love the way you're talking about your favourite things, its very cute!",
"21.I love that you dont give up, i know you have the strenght in you to beat the whole world!!",
"22.For the million little things about you that make you Claire, there is no other person like you!",
"23.For your curiosity!! I love it so much when you ask more questions about something, i think its precious..!",
"24.For your mind and your thoughts, as many as there of you in here, i love each one of you!" ,
"25.I love you for your care, how you seem to learn more and more ways to express it and be there for me, i hope i am able to show you just the same amount of it : 3",
"26.I love you for your patience (yes) (this thing took me 4 days to make) (yes i have been making it ever since i mentioned it and told you i will make it soon) (not soon,,.)",
"27.For how you grow more and more confident in yourself! I think youre the best baby, and you should be very in love with yourself, just how i am!!",
"28.For the bright memories you gave me, i cherish them and keep deep in my heart.",
"29.For how you feel like coming back home after a long freezing walk. Thats how you make me feel when i talk with you!" ,
"30.I love you for your beauty, i have never thought there would be a being that i could love so much for the way they look, but you managed to do that!!",
"31.I love you for making me feel seen, and heard. It truly makes me feel that way, and i appreciate every effort you do for me.",
"32.I love you for trusting me enough to know all of you, your fears and worries, and i hope i will be able to free your heart from those one day",
"33.For being honest. Honesty is very important for me, and im so glad you're the person who doesnt hide things from me, i love you very much for being honest.",
"34.I love you for making me feel happy being with you! And i hope i do too ^^ You're so precious to me, my little yummy thing.. jshssjh",
"35.I love you for noticing things about me, i get very happy when you notice them (iwantedyoutosee), and i do notice little things about you too! And try to memorise all of them 🥺",
"36.For your accent, i personally think the way you talk is very cute sjshsjh (AND ITS TRUE.)",
"37.I really love how you make simple things feel special, you truly give them a deeper meaning",
"38.I love you for being passionate about life. Still going even when things get bad for us, you inspire me a lot, my cutie.." ,
"39.For listening to me and being here all the time, i appreciate it a lot, no one was doing this for me before, and i do intend to be there as much as possible for you too!",
"40.I love your personality. I think you're just so different from other people, and i love learning things about you.",
"41.I love how your eyes shine on some of the pictures, they look like two bright suns, smiling just for me : 3" ,
"42.I love you for being mine!! and mine aloneee!! MUHAHAHAAH IM STEALING YOU FROM EVERYONE!!",
"43.I love your neck, and im going to bite it all over, Just be Patient, sweetheart.",
"44.I love your skin, i want to touch you all over and trace the freckles you might have, and kiss each centimeter of your being",
"45.I love how your hair looks messy sometimes jsshjh i think its very cute and i wish to see how it would look in the morning",
"46.I love your little sighs and and noises you make, theyre very cute!!",
"47.I love when you get blushy and start to talk so cutely to me.. I love it very much!!🥺",
"48.I Love you for being silly." ,
"49.For letting yourself be who you are with me! I love that you are you, not someone you are not. And the many you that exists...😉",
"50.I love you for being able to apologise, it takes a lot to admit you did a mistake, and i think you're a very strong person for not being arrogant like other people. Thank you, my dear",
"51.For forgiving me and letting me still be with you, accepting who i am.. I could not be grateful for all you do",
"52.For carrying so much, and never giving up on being yourself, despite how rude and mean other people could be, youre very strong",
"53.For the way you're beautiful because you are you, you dont follow after someone else, you're unique on your own, and i think its what makes you so pretty and gorgeous to me",
"54.I love you for your music taste, and the so many things i discovered because of you!!",
"55.For the sound of you breathing. I love it, ok? No questions asked....",
"56.I love your whispers, its really soft and it tickles my brain in a pleasant way unlike all others...",
"57.For how adorable you are! So cute!",
"58.For letting me feel safe when i feel scared, youre so so so so brave Unlike Me.." ,
"59.I love your lips. They just look so sweet, i could kiss them forever..Oh to be kissing you right now!..",
"60.I love you for the things you create, everything you do is so precious to me, and i can see the effort you put into it.",
"61.I love your scent, i didn’t get yet to smell it myself, but from the way you describe it im sure it smells heavenly!",
"62.I love you just for your existence!! Im very glad i got to meet you out of all people.",
"63.I love you for being so gorgeous, the prettiest thing ever! Ah.. Just let me worship you already.",
"64.I love how smart you are, you always know something that i dont, and it amazes me 🥺",
"65.I love that we have met so long ago, and yet our love still keeps on growing bigger and bigger",
"66.I love your jokes, and how you make me smile until my face hurts from smiling too much, i dont say it often, but you really are very funny",
"67. ( there could have been a joke ) I love how you never seem to make me feel bored with you, i always have fun!! (67)",
"68.I know that im lucky i got you, because when i go to sleep i have to imagine you next to me and i get very comfortable with my pillow 😋😋",
"69.I love that we fit so well together. Like two pieces of one. or sixtynine.😉",
"70.You make me feel complete, in the best way possible, like i actually Have someone to guard me and i have someone to fight for.. Its truly a very good feeling..",
"71.I love that when we met i just knew it was to be you, i dont know how, im sure we are just interlinked somehow... Like Aliens..zipzop...",
"72.I adore the way you say 'i love you'! Its so cute and lovely..",
"73.I love your accessories, your taste in them is incredible!",
"74.I love that whenever i feel bad you're the one to say that you love me, and it honestly helps me a lot",
"75.Because youre so sweet to me, i can't help it but melt right into you, and i hope i do so as well < 3",
"76.Because youre glowing, and i can feel the warmth from you!! Your love is very strong, just how mine is.." ,
"77.Because youre real, and i still cant yet comprehend that you exist and i get to call you mine",
"78.Because youre literally an angel that came on this earth from heavens!! That i adore so much.." ,
"79.I love the love you show me every single day, and i hope you love it as well!!",
"80.Because youre my awesome sauce cutie patootie and i want to hug you and hold you close",
"81.I really love that you try new things, and it makes me happy to know you liked something",
"82.I love you for the way you make my body feel secure and warm, instead of butterflies that make you feel scared, i know that its true love, because i am not scared",
"83.I love that youre in my life, and i dont want to let go",
"84.Because you sometimes guess what i want to say, and i think its very silly we can read our thoughts",
"85.I love when you get shy. Its incredibly cute. And i want to make you even more cute." ,
"86.How you value even the things that dont matter, i really appreciate you being thankful for what i do",
"87.The way you remind me of the stars in the night sky, just as bright as them, you light up the path for me, my sweet love.." ,
"88.I love when you call me yours, it warms up my heart jssjhsj" ,
"89.Is there a way to express such love? If i personally could i would kiss you all over your cute face, and make out with you for hours",
"90.I love you for nothing, because my heart decided to fall with you and now it cant seem to find reasons not to..flaws or not i love them all" ,
"91.Because we make plans together, and i look forward to do them with you, and have lots of fun!!",
"92.Because youre my babyyy!! How could i not love my sweet love? Theyre everything for me.. My only one.." ,
"93.Because you are being yourself with me, and i get to love every part that there is",
"94.I love your name, and i think it sounds incredibly beautiful..My favourite..Eclairs..ssjhshsjh, but honestly, its really pretty",
"95.Because youre the only person who saw me, really me, and proved to me that even such people like me could be loved, and i want to make you feel that way too" ,
"96.Because even in silence i dont feel afraid, its comforting, and i know the person who is there with me wont judge me for anything",
"97.'Who's your light now? I love you to the end' Claire. because you light up my world.",
"98.I love you because you look so gorgeous, like some kind of deity..Yes...Yes you are truly..",
"99.Because my love is unlimited and i want to love you.",
"100.I love you so much that there is never enough reasons to love every moment spent with you, my love.."
];

// reasons.html//

const card = document.getElementById("reason-card");

if(card){

    let remaining =
        JSON.parse(localStorage.getItem("remainingReasons"));

    if(!remaining){

        remaining = [...reasons];

    }

    showProgress();

    function showReason(){

        if(remaining.length === 0){

            card.innerHTML =
            "this is only a little bit of my love.. THERE IS SO MUCH MORE!! i would never be able to express it sigh.. because there is so much!!.. Ah. Im going to cover you in kisses. And tuck you into bed with me. I love you so much, okay? Happy birthday my love!!";

            localStorage.removeItem("remainingReasons");

            return;

        }

        const random =
        Math.floor(Math.random()*remaining.length);

        card.innerHTML = remaining[random];

        remaining.splice(random,1);

        localStorage.setItem(
            "remainingReasons",
            JSON.stringify(remaining)
        );

        showProgress();

    }

    function showProgress(){

        document.getElementById("progress").innerHTML =
        (reasons.length-remaining.length)
        + " / "
        + reasons.length;

    }

    
    window.showReason = showReason;
//SPRINKLES YAAYAYAYAYAYAYAYA//
}
function sprinkle() {

    confetti({

        particleCount: 140,

        spread: 100,

        origin: {
            y: 0.7
        },

       colors: [
    "#ff595e", 
    "#ff924c", 
    "#ffca3a", 
    "#8ac926",
    "#52b788", 
    "#1982c4", 
    "#4267ac",
    "#6a4c93", 
    "#f15bb5", 
    "#ffffff"  
]

    });

}