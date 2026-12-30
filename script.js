
const canvas = document.getElementById("flowerCanvas");
const ctx = canvas.getContext("2d");

const W = 300;
const H = 300;
const P = 3;

canvas.width = W;
canvas.height = H;
ctx.imageSmoothingEnabled = false;

const flowers = [
    {x:75, y:92, c:"#f0a2b9", s:1.1},
    {x:115, y:65, c:"#c47caa", s:1.2},
    {x:153, y:80, c:"#e5a0b0", s:1.1},
    {x:190, y:65, c:"#e8c76d", s:1.1},
    {x:225, y:105, c:"#a88cc2", s:1.2},
    {x:95, y:140, c:"#d9b75d", s:1},
    {x:145, y:130, c:"#b88acb", s:1.2},
    {x:195, y:140, c:"#df806c", s:1.1},
    {x:120, y:175, c:"#e18ba6", s:1.1},
    {x:165, y:190, c:"#b88bc8", s:1},
    {x:210, y:180, c:"#e6c76c", s:1}
];

function rect(x,y,color,size=P) {
    ctx.fillStyle=color;
    ctx.fillRect(Math.round(x),Math.round(y),size,size);
}

function pixelLine(x1,y1,x2,y2,color) {
    const steps= Math.max(
        Math.abs(x2-x1),
        Math.abs(y2-y1)
    );

    for(let i=0;i<=steps;i++){
        const t=i/steps;
        rect(
            x1+(x2-x1)*t,
            y1+(y2-y1)*t,
            color
        );
    }
}

function drawStem(f,time){
    const sway=Math.sin(time*0.0015+f.x)*3;

    const endX=150;
    const endY=292;

    for(let i=0;i<65;i++){
        const t=i/65;
        const x=endX+(f.x+sway-endX)*t;
        const y=endY+(f.y+25-endY)*t;

        rect(x,y,
            i%4===0 ? "#73936b":"#426a50"
        );
    }

    // Leaves
    const lx=endX+(f.x-endX)*0.45;
    const ly=endY+(f.y-endY)*0.45;

    for(let i=0;i<7;i++){
        rect(lx+i*3,ly-i*2,"#63885d");
        rect(lx-i*3,ly+i,"#416c4d");
    }
}

function drawFlower(f,time){
    const sway=Math.sin(time*0.0015+f.x)*3;
    const x=f.x+sway;
    const y=f.y;

    const radius=15*f.s;

    // Flower shadow
    for(let py=-radius;py<=radius;py+=P){
        for(let px=-radius;px<=radius;px+=P){

            const d=Math.sqrt(px*px+py*py);

            if(d<radius){
                const shade=
                    d<radius*0.45 ? f.c :
                    d<radius*0.75 ? "#a45e83" :
                    "#68465e";

                rect(x+px,y+py,shade);
            }
        }
    }

    // Petal highlights
    for(let i=0;i<5;i++){
        const angle=i*Math.PI*2/5;
        const px=x+Math.cos(angle)*7;
        const py=y+Math.sin(angle)*7;

        rect(px,py,"#f7c6d5",P*2);
    }

    // Center
    rect(x-P,y-P,"#fff0cf",P*2);
}

function drawWhiteFlower(x,y){
    rect(x,y-P,"#fff0e6");
    rect(x-P,y,"#fff0e6");
    rect(x+P,y,"#fff0e6");
    rect(x,y+P,"#fff0e6");
    rect(x,y,"#e6c98b");
}

function drawBackground(){
    ctx.fillStyle="#080b0d";
    ctx.fillRect(0,0,W,H);

    // Subtle pixel texture
    for(let i=0;i<500;i++){
        const x=Math.random()*W;
        const y=Math.random()*H;

        rect(x,y,"#111a1a",1);
    }
}

function draw(time=0){
    drawBackground();

    // Stems behind flowers
    flowers.forEach(f=>drawStem(f,time));

    // Bouquet flowers
    flowers.forEach(f=>drawFlower(f,time));

    // Tiny white flowers
    const whiteFlowers=[
        [65,110],[85,125],[110,105],
        [140,100],[180,105],[220,125],
        [75,155],[105,190],[190,175],
        [225,160],[150,205]
    ];

    whiteFlowers.forEach(([x,y])=>{
        drawWhiteFlower(x,y);
    });

    // Floating petals
    for(let i=0;i<12;i++){
        const x=(i*47+time*0.012)%W;
        const y=(i*29+Math.sin(time*0.001+i)*8)%H;

        rect(x,y,"#d985a9");
    }

    requestAnimationFrame(draw);
}

requestAnimationFrame(draw);
