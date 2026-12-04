
/* ================================= */
/* 요소 불러오기 */
/* ================================= */

const cafe = document.getElementById("cafe");

const barista = document.getElementById("barista");
const baristaSpeech = document.getElementById("barista_speech");

const darkOverlay = document.getElementById("dark_overlay");
const intro = document.getElementById("intro");

const clockArea = document.querySelector(".clock_area");
const clock = document.getElementById("clock");
const time = document.getElementById("time");

const customerIntro = document.getElementById("customer_intro");

const customerCasual = document.getElementById("customer_casual");
const customerCasualSeated = document.getElementById("customer_casual_seated");

const tableSmall = document.getElementById("table_small");
const tableSet = document.getElementById("table_set");

const customerSpeech01 = document.getElementById("customer_speech_01");
const customerSpeech02 = document.getElementById("customer_speech_02");

const customerStudy = document.getElementById("customer_study");
const customerStudySeated = document.getElementById("customer_study_seated");


/* ================================= */
/* 남학생 말풍선 생성 */
/* ================================= */

const customerStudySpeech = document.createElement("img");

customerStudySpeech.id = "customer_study_speech";
customerStudySpeech.src = "image/speech_customer_study_01.png";

customerStudySpeech.classList.add("customer_speech");

customerStudySpeech.style.width = "450px";
customerStudySpeech.style.left = "580px";
customerStudySpeech.style.bottom = "450px";

cafe.appendChild(customerStudySpeech);


/* ================================= */
/* 바리스타 두 번째 말풍선 생성 */
/* ================================= */

const baristaSpeech02 = document.createElement("img");

baristaSpeech02.id = "barista_speech_02";
baristaSpeech02.src = "image/speech_barista_02.png";

baristaSpeech02.classList.add("customer_speech");

/* 기존 바리스타 말풍선 위치와 크기 유지 */

baristaSpeech02.style.width = "420px";
baristaSpeech02.style.left = "490px";
baristaSpeech02.style.top = "205px";

cafe.appendChild(baristaSpeech02);


/* ================================= */
/* 화면 크기 조정 */
/* ================================= */

function resizeCafe() {

    const screenWidth = window.innerWidth;
    const screenHeight = window.innerHeight;

    const scale = Math.max(
        screenWidth / 1920,
        screenHeight / 1080
    );

    const x = (screenWidth - 1920 * scale) / 2;
    const y = (screenHeight - 1080 * scale) / 2;

    cafe.style.left = `${x}px`;
    cafe.style.top = `${y}px`;
    cafe.style.transform = `scale(${scale})`;
}

window.addEventListener("resize", resizeCafe);

resizeCafe();


/* ================================= */
/* 초기 시간 */
/* ================================= */

clock.src = "image/clock_09_am.png";
time.src = "image/AM_09_00.png";


/* ================================= */
/* 일반 손님 걷기 이미지 */
/* ================================= */

const customerWalkFrames = [

    "image/customer_walk_01.png",
    "image/customer_walk_02.png",
    "image/customer_walk_03.png",
    "image/customer_walk_04.png"

];


/* ================================= */
/* 남학생 걷기 이미지 */
/* ================================= */

const studyWalkFrames = [

    "image/customer_study_walk_01.png",
    "image/customer_study_walk_02.png",
    "image/customer_study_walk_03.png",
    "image/customer_study_walk_04.png"

];


/* ================================= */
/* 이미지 미리 불러오기 */
/* ================================= */

const preloadImages = [

    "image/clock_11_am.png",
    "image/AM_11_00.png",
    "image/barista_idle.png",
    "image/text_customer_arrival.png",
    "image/customer_casual_seated.png",
    "image/customer_study_seated.png",
    "image/speech_customer_casual_01.png",
    "image/speech_customer_casual_02.png",
    "image/speech_customer_study_01.png",
    "image/speech_barista_02.png",

    ...customerWalkFrames,
    ...studyWalkFrames

].map(src => {

    const img = new Image();
    img.src = src;

    return img;
});


/* ================================= */
/* 인터랙션 상태 관리 */
/* ================================= */

let currentStep = 0;
let isAnimating = false;

let wheelReady = true;
let wheelTimer;

let baristaOutlineTimer = null;
let casualOutlineTimer = null;
let studyOutlineTimer = null;


/* ================================= */
/* 일반 손님 걷기 */
/* ================================= */

let customerFrameIndex = 0;
let customerWalkTimer = null;

function startCustomerWalk() {

    clearInterval(customerWalkTimer);

    customerFrameIndex = 0;

    customerCasual.src =
        customerWalkFrames[customerFrameIndex];

    customerCasual.classList.remove("hide");
    customerCasual.classList.add("walking");

    customerWalkTimer = setInterval(() => {

        customerFrameIndex =
            (customerFrameIndex + 1) %
            customerWalkFrames.length;

        customerCasual.src =
            customerWalkFrames[customerFrameIndex];

    }, 150);
}


function stopCustomerWalk() {

    clearInterval(customerWalkTimer);

    customerWalkTimer = null;
}


/* ================================= */
/* 남학생 크기 */
/* ================================= */

customerStudy.style.width = "300px";


/* ================================= */
/* 남학생 이동 경로 */
/* ================================= */

const studyPath = document.createElementNS(
    "http://www.w3.org/2000/svg",
    "path"
);

studyPath.setAttribute(

    "d",

    "M 620 0 " +
    "C 670 100, 790 190, 850 260 " +
    "C 920 330, 850 390, 750 420 " +
    "C 650 450, 600 510, 530 570"

);


/* ================================= */
/* 남학생 걷기 애니메이션 */
/* ================================= */

let studyAnimationFrame = null;

function startStudyWalk() {

    const duration = 4500;

    const pathLength = studyPath.getTotalLength();

    let startTime = null;
    let lastFrame = -1;
    let facing = 1;

    customerStudy.classList.remove("hide");
    customerStudy.classList.add("walking");

    customerStudy.style.opacity = "0";

    customerStudy.src = studyWalkFrames[0];


    function animateStudy(timestamp) {

        if (startTime === null) {

            startTime = timestamp;
        }

        const elapsed = timestamp - startTime;

        const progress = Math.min(
            elapsed / duration,
            1
        );

        const distance = progress * pathLength;

        const position = studyPath.getPointAtLength(
            distance
        );

        const previous = studyPath.getPointAtLength(
            Math.max(0, distance - 3)
        );

        const next = studyPath.getPointAtLength(
            Math.min(pathLength, distance + 3)
        );


        /* 방향에 따른 좌우반전 */

        const direction = next.x - previous.x;

        if (direction > 0.15) {

            facing = 1;
        }

        if (direction < -0.15) {

            facing = -1;
        }


        /* 걷기 이미지 반복 */

        const frameIndex =
            Math.floor(elapsed / 150) %
            studyWalkFrames.length;

        if (frameIndex !== lastFrame) {

            customerStudy.src =
                studyWalkFrames[frameIndex];

            lastFrame = frameIndex;
        }


        /* 이동 좌표 */

        customerStudy.style.left =
            `${position.x}px`;

        customerStudy.style.top =
            `${position.y}px`;


        /* 걸음에 따른 움직임 */

        const bounce =
            -Math.abs(Math.sin(elapsed / 95)) * 2;

        customerStudy.style.transform =
            `translateY(${bounce}px) scaleX(${facing})`;


        /* 자연스러운 등장 */

        customerStudy.style.opacity =
            Math.min(elapsed / 350, 1);


        /* 가구 앞뒤 레이어 */

        if (progress < 0.42) {

            customerStudy.style.zIndex = "28";

        } else {

            customerStudy.style.zIndex = "31";
        }


        if (progress < 1) {

            studyAnimationFrame =
                requestAnimationFrame(animateStudy);

        } else {

            studyAnimationFrame = null;

            finishStudyWalk();
        }
    }

    studyAnimationFrame =
        requestAnimationFrame(animateStudy);
}


/* ================================= */
/* 남학생 착석 */
/* ================================= */

function finishStudyWalk() {

    customerStudy.classList.remove("walking");
    customerStudy.classList.add("hide");

    customerStudy.style.opacity = "0";

    tableSet.classList.add("occupied");

    customerStudySeated.classList.add("show");

    currentStep = 13;

    isAnimating = false;

    activateStudyOutline();
}


/* ================================= */
/* 남학생 윤곽선 반짝임 */
/* ================================= */

function activateStudyOutline() {

    clearTimeout(studyOutlineTimer);

    studyOutlineTimer = setTimeout(() => {

        if (
            currentStep === 13 &&
            customerStudySeated.classList.contains("show")
        ) {

            customerStudySeated.classList.add("clickable");
        }

    }, 1000);
}


/* ================================= */
/* 시간 변경 */
/* ================================= */

function changeTime(clockImage, timeImage, timeLabel) {

    clock.src = clockImage;
    time.src = timeImage;
    time.alt = timeLabel;
}


/* ================================= */
/* 전체 스크롤 인터랙션 */
/* ================================= */

window.addEventListener("wheel", (event) => {

    event.preventDefault();

    clearTimeout(wheelTimer);

    wheelTimer = setTimeout(() => {

        wheelReady = true;

    }, 250);

    if (!wheelReady || isAnimating) return;

    if (event.deltaY <= 0) return;

    wheelReady = false;


    /* STEP 01 : 조명 켜기 */

    if (currentStep === 0) {

        currentStep = 1;
        isAnimating = true;

        intro.classList.add("hide");

        darkOverlay.classList.add("light_on");

        setTimeout(() => {

            clockArea.classList.add("show");

        }, 1000);

        setTimeout(() => {

            isAnimating = false;

        }, 1800);

        return;
    }


    /* STEP 02 : 바리스타 등장 */

    if (currentStep === 1) {

        currentStep = 2;
        isAnimating = true;

        barista.classList.add("walking");

        return;
    }


    /* STEP 04 : 바리스타 말풍선 사라짐 */

    if (currentStep === 3) {

        currentStep = 4;
        isAnimating = true;

        baristaSpeech.classList.remove("show");
        baristaSpeech.classList.add("hide");

        setTimeout(() => {

            isAnimating = false;

        }, 1200);

        return;
    }


    /* STEP 05 : 두 번째 인트로 */

    if (currentStep === 4) {

        currentStep = 5;
        isAnimating = true;

        clockArea.classList.remove("instant");
        clockArea.classList.add("fade_out");

        darkOverlay.classList.remove("light_on");

        setTimeout(() => {

            customerIntro.classList.remove("hide");
            customerIntro.classList.add("show");

        }, 1000);

        setTimeout(() => {

            isAnimating = false;

        }, 2000);

        return;
    }


    /* STEP 06 : AM 11:00 */

    if (currentStep === 5) {

        currentStep = 6;
        isAnimating = true;

        customerIntro.classList.add("hide");

        darkOverlay.classList.add("light_on");

        changeTime(

            "image/clock_11_am.png",
            "image/AM_11_00.png",
            "AM 11:00"

        );

        setTimeout(() => {

            clockArea.classList.remove("fade_out");
            clockArea.classList.add("show");
            clockArea.classList.add("instant");

        }, 1000);

        setTimeout(() => {

            clockArea.classList.remove("instant");

            isAnimating = false;

        }, 1100);

        return;
    }


    /* STEP 07 : 여자 손님 입장 */

    if (currentStep === 6) {

        currentStep = 7;
        isAnimating = true;

        startCustomerWalk();

        return;
    }


    /* STEP 10 : 두 번째 여자 말풍선 */

    if (currentStep === 9) {

        currentStep = 10;
        isAnimating = true;

        customerSpeech01.classList.remove("show");
        customerSpeech01.classList.add("hide");

        setTimeout(() => {

            customerSpeech02.classList.remove("hide");
            customerSpeech02.classList.add("show");

        }, 1200);

        setTimeout(() => {

            isAnimating = false;

        }, 1800);

        return;
    }


    /* STEP 11 : 여자 말풍선 사라짐 */

    if (currentStep === 10) {

        currentStep = 11;
        isAnimating = true;

        customerSpeech02.classList.remove("show");
        customerSpeech02.classList.add("hide");

        setTimeout(() => {

            isAnimating = false;

        }, 1200);

        return;
    }


    /* STEP 12 : 남학생 입장 */

    if (currentStep === 11) {

        currentStep = 12;
        isAnimating = true;

        startStudyWalk();

        return;
    }


    /* STEP 15 : 남학생 말풍선 사라짐 */

    if (currentStep === 14) {

        currentStep = 15;
        isAnimating = true;

        customerStudySpeech.classList.remove("show");
        customerStudySpeech.classList.add("hide");

        setTimeout(() => {

            isAnimating = false;

        }, 1200);

        return;
    }


    /* ================================= */
    /* STEP 16 : 바리스타 두 번째 말풍선 등장 */
    /* ================================= */

    if (currentStep === 15) {

        currentStep = 16;
        isAnimating = true;

        baristaSpeech02.classList.remove("hide");
        baristaSpeech02.classList.add("show");

        setTimeout(() => {

            isAnimating = false;

        }, 600);

        return;
    }


    /* ================================= */
    /* STEP 17 : 바리스타 두 번째 말풍선 사라짐 */
    /* ================================= */

    if (currentStep === 16) {

        currentStep = 17;
        isAnimating = true;

        baristaSpeech02.classList.remove("show");
        baristaSpeech02.classList.add("hide");

        setTimeout(() => {

            isAnimating = false;

        }, 1200);

        return;
    }

}, { passive: false });


/* ================================= */
/* 바리스타 걷기 종료 */
/* ================================= */

barista.addEventListener("animationend", (event) => {

    if (event.animationName !== "baristaWalk") return;

    barista.style.left = "330px";
    barista.style.top = "240px";
    barista.style.opacity = "1";

    barista.classList.remove("walking");

    barista.src = "image/barista_idle.png";

    barista.style.transform = "scaleX(1)";

    isAnimating = false;

    clearTimeout(baristaOutlineTimer);

    baristaOutlineTimer = setTimeout(() => {

        if (currentStep === 2) {

            barista.classList.add("clickable");
        }

    }, 1000);
});


/* ================================= */
/* 바리스타 클릭 */
/* ================================= */

barista.addEventListener("click", () => {

    if (currentStep !== 2) return;

    if (!barista.classList.contains("clickable")) return;

    barista.classList.remove("clickable");

    baristaSpeech.classList.remove("hide");
    baristaSpeech.classList.add("show");

    currentStep = 3;
    isAnimating = true;

    setTimeout(() => {

        isAnimating = false;

    }, 600);
});


/* ================================= */
/* 여자 손님 걷기 종료 */
/* ================================= */

customerCasual.addEventListener("animationend", (event) => {

    if (event.animationName !== "customerWalk") return;

    stopCustomerWalk();

    customerCasual.classList.add("hide");
    customerCasual.classList.remove("walking");

    tableSmall.classList.add("occupied");

    customerCasualSeated.classList.add("show");

    currentStep = 8;
    isAnimating = false;

    clearTimeout(casualOutlineTimer);

    casualOutlineTimer = setTimeout(() => {

        if (currentStep === 8) {

            customerCasualSeated.classList.add("clickable");
        }

    }, 1000);
});


/* ================================= */
/* 여자 손님 클릭 */
/* ================================= */

customerCasualSeated.addEventListener("click", () => {

    if (currentStep !== 8) return;

    if (!customerCasualSeated.classList.contains("clickable")) {

        return;
    }

    customerCasualSeated.classList.remove("clickable");

    customerSpeech01.classList.remove("hide");
    customerSpeech01.classList.add("show");

    currentStep = 9;
    isAnimating = true;

    setTimeout(() => {

        isAnimating = false;

    }, 600);
});


/* ================================= */
/* 남학생 클릭 */
/* ================================= */

customerStudySeated.addEventListener("click", () => {

    if (currentStep !== 13) return;

    if (!customerStudySeated.classList.contains("clickable")) {

        return;
    }

    clearTimeout(studyOutlineTimer);

    currentStep = 14;
    isAnimating = true;

    customerStudySeated.classList.remove("clickable");

    customerStudySpeech.classList.remove("hide");
    customerStudySpeech.classList.add("show");

    setTimeout(() => {

        isAnimating = false;

    }, 600);
});


/* ================================= */

/* ================================= */



/* 바리스타 두 번째 말풍선 클릭 인터랙션 */

window.addEventListener("wheel", (event) => {

    if (currentStep !== 15) return;
    if (isAnimating || !wheelReady) return;
    if (event.deltaY <= 0) return;

    event.stopImmediatePropagation();
    event.preventDefault();

    currentStep = 15.5;
    wheelReady = false;

    barista.classList.add("clickable");

    clearTimeout(wheelTimer);

    wheelTimer = setTimeout(() => {
        wheelReady = true;
    }, 250);

}, { capture: true, passive: false });


barista.addEventListener("click", () => {

    if (currentStep !== 15.5) return;
    if (!barista.classList.contains("clickable")) return;

    barista.classList.remove("clickable");

    currentStep = 16;
    isAnimating = true;

    baristaSpeech02.classList.remove("hide");
    baristaSpeech02.classList.add("show");

    setTimeout(() => {
        isAnimating = false;
    }, 600);

});
/* ================================= */
/* SCENE 03 : PM 02:00 장면 전환 */
/* ================================= */


/* 좌석 부족 인트로 생성 */

const shortageIntro = document.createElement("div");

shortageIntro.id = "shortage_intro";

Object.assign(shortageIntro.style, {

    position: "absolute",
    inset: "0",
    zIndex: "110",
    opacity: "0",
    pointerEvents: "none",
    transition: "opacity 1s ease-in-out"

});


/* 중앙 멘트 이미지 생성 */

const shortageText = document.createElement("img");

shortageText.src = "image/text_seat_shortage.png";

Object.assign(shortageText.style, {

    position: "absolute",
    width: "650px",
    height: "auto",
    top: "50%",
    left: "50%",
    transform: "translate(-50%, -50%)",
    pointerEvents: "none",
    userSelect: "none"

});

shortageIntro.appendChild(shortageText);

cafe.appendChild(shortageIntro);


/* 오후 2시 이미지 미리 불러오기 */

const afternoonImages = [

    "image/clock_02_pm.png",
    "image/PM_02_00.png",
    "image/text_seat_shortage.png"

].map(src => {

    const img = new Image();
    img.src = src;

    return img;

});


/* ================================= */
/* 오후 2시 자동 장면 전환 */
/* ================================= */

function startAfternoonScene() {

    currentStep = 18;
    isAnimating = true;


    /* 화면 어두워짐 + 기존 시계 사라짐 */

    darkOverlay.classList.remove("light_on");

    clockArea.classList.remove("instant");
    clockArea.classList.add("fade_out");


    /* 1초 후 중앙 멘트 등장 */

    setTimeout(() => {

        shortageIntro.style.opacity = "1";

    }, 1000);


    /* 멘트 등장 완료 후 2초 유지 */

    setTimeout(() => {

        shortageIntro.style.opacity = "0";

    }, 4000);


    /* 멘트 사라진 후 화면 밝아짐 */

    setTimeout(() => {

        changeTime(

            "image/clock_02_pm.png",
            "image/PM_02_00.png",
            "PM 02:00"

        );

        darkOverlay.classList.add("light_on");

    }, 5000);


    /* 화면이 완전히 밝아지면 시계 등장 */

    setTimeout(() => {

        clockArea.classList.remove("fade_out");

        clockArea.classList.add("show", "instant");

    }, 6000);


    /* 오후 2시 장면 전환 완료 */

    setTimeout(() => {

        clockArea.classList.remove("instant");

        currentStep = 19;
        isAnimating = false;

    }, 6100);

}


/* ================================= */
/* 바리스타 두 번째 말풍선 종료 감지 */
/* ================================= */

baristaSpeech02.addEventListener("animationend", (event) => {

    if (event.animationName !== "speechDisappear") return;

    if (currentStep !== 17) return;

    startAfternoonScene();

});


/* ================================= */

/* ================================= */








/* 오후 2시 장면 전환 속도 및 크기 수정 */

shortageText.style.width = "800px";

startAfternoonScene = function () {

    currentStep = 18;
    isAnimating = true;

    darkOverlay.style.transition =
        "opacity 0.6s ease-in-out";

    clockArea.style.transition =
        "opacity 0.6s ease-in-out";


    /* 화면 어두워짐 */

    darkOverlay.classList.remove("light_on");

    clockArea.classList.remove("instant");
    clockArea.classList.add("fade_out");


    /* 중앙 멘트 등장 */

    setTimeout(() => {

        shortageIntro.style.opacity = "1";

    }, 600);


    /* 중앙 멘트 사라짐 */

    setTimeout(() => {

        shortageIntro.style.opacity = "0";

    }, 3600);


    /* 화면 다시 밝아짐 */

    setTimeout(() => {

        changeTime(
            "image/clock_02_pm.png",
            "image/PM_02_00.png",
            "PM 02:00"
        );

        darkOverlay.classList.add("light_on");

    }, 4600);


    /* 오후 2시 시계 등장 */

    setTimeout(() => {

        clockArea.style.transition = "";

        clockArea.classList.remove("fade_out");
        clockArea.classList.add("show", "instant");

    }, 5200);


    /* 장면 전환 완료 */

    setTimeout(() => {

        darkOverlay.style.transition = "";

        clockArea.classList.remove("instant");

        currentStep = 19;
        isAnimating = false;

    }, 5300);

};

/* ================================= */
/* 오후 2시 : 카공 여학생 소파 착석 */
/* ================================= */

const tableSofa = document.querySelector(".furniture.sofa");

const femaleStudyImage =
    "image/customer_study_female_seated.png";

const femaleStudyPreload = new Image();
femaleStudyPreload.src = femaleStudyImage;


/* 기존 소파와 동일한 위치 및 크기 */

const femaleStudySeated = tableSofa.cloneNode(false);

femaleStudySeated.id = "customer_study_female_seated";
femaleStudySeated.src = femaleStudyImage;

femaleStudySeated.style.opacity = "0";
femaleStudySeated.style.transition =
    "opacity 0.7s ease-in-out";

tableSofa.style.transition =
    "opacity 0.7s ease-in-out";

tableSofa.after(femaleStudySeated);


/* 기존 오후 2시 장면 유지 */

const previousAfternoonScene = startAfternoonScene;

let femaleStudyTimer = null;

startAfternoonScene = function () {

    clearTimeout(femaleStudyTimer);

    tableSofa.style.opacity = "1";
    femaleStudySeated.style.opacity = "0";

    previousAfternoonScene();

    /* 화면이 밝아진 후 자연스럽게 교체 */

    femaleStudyTimer = setTimeout(() => {

        tableSofa.style.opacity = "0";
        femaleStudySeated.style.opacity = "1";

    }, 5600);

};







/* ================================= */
/* 오후 2시 : 창가 독서 남자 착석 */
/* ================================= */

const tableWindow = document.querySelector(".furniture.window");

const maleReadingImage =
    "image/customer_reading_male_seated.png";


/* 이미지 미리 불러오기 */

const maleReadingPreload = new Image();
maleReadingPreload.src = maleReadingImage;


/* 기존 창가 테이블 위치 및 크기 복제 */

const maleReadingSeated = tableWindow.cloneNode(false);

maleReadingSeated.id = "customer_reading_male_seated";
maleReadingSeated.src = maleReadingImage;
maleReadingSeated.style.left = "1020px";
maleReadingSeated.style.top = "307px";
maleReadingSeated.style.width = "402px";

maleReadingSeated.style.opacity = "0";
maleReadingSeated.style.transition =
    "opacity 0.7s ease-in-out";

tableWindow.style.transition =
    "opacity 0.7s ease-in-out";

tableWindow.after(maleReadingSeated);


/* 기존 오후 2시 애니메이션 유지 */

const afternoonSceneWithFemale = startAfternoonScene;

let maleReadingTimer = null;

startAfternoonScene = function () {

    clearTimeout(maleReadingTimer);

    tableWindow.style.opacity = "1";
    maleReadingSeated.style.opacity = "0";

    afternoonSceneWithFemale();

    /* 여학생 착석 이후 남자 손님 등장 */

    maleReadingTimer = setTimeout(() => {

        tableWindow.style.opacity = "0";
        maleReadingSeated.style.opacity = "1";

    }, 6600);

};







/* ================================= */
/* 오후 3시 : 갈등의 시작 */
/* ================================= */

const conflictIntro = document.createElement("div");

conflictIntro.id = "conflict_intro";

Object.assign(conflictIntro.style, {
    position: "absolute",
    inset: "0",
    zIndex: "110",
    opacity: "0",
    pointerEvents: "none",
    transition: "opacity 1s ease-in-out"
});


/* 중앙 멘트 이미지 */

const conflictText = document.createElement("img");

conflictText.src = "image/text_conflict_begin.png";

Object.assign(conflictText.style, {
    position: "absolute",
    width: "850px",
    height: "auto",
    top: "50%",
    left: "50%",
    transform: "translate(-50%, -50%)",
    pointerEvents: "none",
    userSelect: "none"
});

conflictIntro.appendChild(conflictText);
cafe.appendChild(conflictIntro);


/* 오후 3시 이미지 미리 불러오기 */

const conflictPreload = [
    "image/text_conflict_begin.png",
    "image/clock_03_pm.png",
    "image/PM_03_00.png"
].map(src => {
    const img = new Image();
    img.src = src;
    return img;
});


/* 모든 손님 착석 완료 후 스크롤 허용 */

const afternoonSceneWithAllCustomers =
    startAfternoonScene;

let afternoonReadyTimer = null;

startAfternoonScene = function () {

    clearTimeout(afternoonReadyTimer);

    afternoonSceneWithAllCustomers();

    afternoonReadyTimer = setTimeout(() => {

        if (currentStep === 19) {
            currentStep = 20;
        }

    }, 7300);

};


/* 오후 3시 장면 전환 */

function startConflictScene() {

    currentStep = 21;
    isAnimating = true;

    darkOverlay.style.transition =
        "opacity 0.6s ease-in-out";

    clockArea.style.transition =
        "opacity 0.6s ease-in-out";


    /* 화면 어두워짐 */

    darkOverlay.classList.remove("light_on");

    clockArea.classList.remove("instant");
    clockArea.classList.add("fade_out");


    /* 중앙 멘트 등장 */

    setTimeout(() => {

        conflictIntro.style.opacity = "1";

    }, 600);


    /* 중앙 멘트 사라짐 */

    setTimeout(() => {

        conflictIntro.style.opacity = "0";

    }, 3600);


    /* 오후 3시로 변경 및 화면 밝아짐 */

    setTimeout(() => {

        changeTime(
            "image/clock_03_pm.png",
            "image/PM_03_00.png",
            "PM 03:00"
        );

        darkOverlay.classList.add("light_on");

    }, 4600);


    /* 화면이 밝아진 직후 시계 표시 */

    setTimeout(() => {

        clockArea.style.transition = "";

        clockArea.classList.remove("fade_out");
        clockArea.classList.add("show", "instant");

    }, 5200);


    /* 장면 전환 완료 */

    setTimeout(() => {

        darkOverlay.style.transition = "";

        clockArea.classList.remove("instant");

        currentStep = 22;
        isAnimating = false;

    }, 5300);

}


/* 스크롤 시 오후 3시 장면 시작 */

window.addEventListener("wheel", (event) => {

    if (currentStep !== 20) return;
    if (isAnimating || !wheelReady) return;
    if (event.deltaY <= 0) return;

    event.preventDefault();
    event.stopImmediatePropagation();

    wheelReady = false;

    clearTimeout(wheelTimer);

    wheelTimer = setTimeout(() => {
        wheelReady = true;
    }, 250);

    startConflictScene();

}, {
    capture: true,
    passive: false
});







/* ================================= */
/* 오후 3시 : 소파 카공녀 인터랙션 */
/* ================================= */


/* 카공녀 말풍선 생성 */

const femaleStudySpeech = document.createElement("img");

femaleStudySpeech.id = "female_study_speech";

femaleStudySpeech.src =
    "image/speech_customer_study_female_01.png";

femaleStudySpeech.classList.add("customer_speech");

Object.assign(femaleStudySpeech.style, {
    width: "750px",
    left: "750px",
    bottom: "580px"
});

cafe.appendChild(femaleStudySpeech);


/* 윤곽선 활성화 */

let femaleOutlineTimer = null;

function activateFemaleStudyOutline() {

    femaleStudySeated.classList.add("clickable");

    femaleStudySeated.style.pointerEvents = "auto";
    femaleStudySeated.style.cursor = "pointer";

}


/* 기존 오후 3시 장면 유지 */

const previousConflictScene = startConflictScene;

startConflictScene = function () {

    clearTimeout(femaleOutlineTimer);

    previousConflictScene();

    femaleOutlineTimer = setTimeout(() => {

        if (currentStep === 22) {

            activateFemaleStudyOutline();

        }

    }, 6300);

};


/* 카공녀 클릭 시 말풍선 등장 */

femaleStudySeated.addEventListener("click", () => {

    if (currentStep !== 22) return;

    if (isAnimating) return;

    if (!femaleStudySeated.classList.contains("clickable")) {
        return;
    }

    femaleStudySeated.classList.remove("clickable");

    femaleStudySeated.style.pointerEvents = "none";
    femaleStudySeated.style.cursor = "default";

    currentStep = 23;
    isAnimating = true;

    femaleStudySpeech.classList.remove("hide");
    femaleStudySpeech.classList.add("show");

    setTimeout(() => {

        isAnimating = false;

    }, 600);

});


/* 다음 스크롤 시 말풍선 사라짐 */

window.addEventListener("wheel", (event) => {

    if (currentStep !== 23) return;

    if (isAnimating || !wheelReady) return;

    if (event.deltaY <= 0) return;

    event.preventDefault();
    event.stopImmediatePropagation();

    currentStep = 24;
    isAnimating = true;
    wheelReady = false;

    femaleStudySpeech.classList.remove("show");
    femaleStudySpeech.classList.add("hide");

    clearTimeout(wheelTimer);

    wheelTimer = setTimeout(() => {

        wheelReady = true;

    }, 250);

    setTimeout(() => {

        isAnimating = false;

    }, 1200);

}, {
    capture: true,
    passive: false
});






/* ================================= */
/* 오후 3시 : 커피 여자 손님 갈등 */
/* ================================= */

const casualConflictSpeech = document.createElement("img");

casualConflictSpeech.id = "casual_conflict_speech";

casualConflictSpeech.src =
    "image/speech_customer_casual_03.png";

casualConflictSpeech.classList.add("customer_speech");

Object.assign(casualConflictSpeech.style, {
    width: "650px",
    left: "1200px",
    bottom: "420px"
});

cafe.appendChild(casualConflictSpeech);


/* 카공녀 말풍선이 사라진 후 윤곽선 활성화 */

femaleStudySpeech.addEventListener("animationend", (event) => {

    if (event.animationName !== "speechDisappear") return;
    if (currentStep !== 24) return;

    setTimeout(() => {

        if (currentStep !== 24) return;

        currentStep = 25;

        customerCasualSeated.classList.add("clickable");

    }, 1000);

});


/* 커피 여자 손님 클릭 */

customerCasualSeated.addEventListener("click", () => {

    if (currentStep !== 25) return;
    if (isAnimating) return;

    if (!customerCasualSeated.classList.contains("clickable")) {
        return;
    }

    customerCasualSeated.classList.remove("clickable");

    currentStep = 26;
    isAnimating = true;

    casualConflictSpeech.classList.remove("hide");
    casualConflictSpeech.classList.add("show");

    setTimeout(() => {

        isAnimating = false;

    }, 600);

});


/* 스크롤하면 말풍선 사라짐 */

window.addEventListener("wheel", (event) => {

    if (currentStep !== 26) return;
    if (isAnimating || !wheelReady) return;
    if (event.deltaY <= 0) return;

    event.preventDefault();
    event.stopImmediatePropagation();

    currentStep = 27;
    isAnimating = true;
    wheelReady = false;

    casualConflictSpeech.classList.remove("show");
    casualConflictSpeech.classList.add("hide");

    clearTimeout(wheelTimer);

    wheelTimer = setTimeout(() => {

        wheelReady = true;

    }, 250);

    setTimeout(() => {

        isAnimating = false;

    }, 1200);

}, {
    capture: true,
    passive: false
});

/* ================================= */
/* 오후 3시 : 커플 손님 등장 */
/* ================================= */

const customerCouple = document.createElement("img");

customerCouple.id = "customer_couple";
customerCouple.src = "image/customer_couple.png";

Object.assign(customerCouple.style, {
    position: "absolute",
    width: "300px",
    height: "auto",
    left: "700px",
    top: "40px",
    zIndex: "28",
    opacity: "0",
    pointerEvents: "none",
    transition: "opacity 0.8s ease-in-out",
    userSelect: "none"
});

cafe.appendChild(customerCouple);


/* 커플 말풍선 생성 */

const coupleSpeech = document.createElement("img");

coupleSpeech.id = "couple_speech";
coupleSpeech.src =
    "image/speech_customer_couple_01.png";

coupleSpeech.classList.add("customer_speech");

Object.assign(coupleSpeech.style, {
    width: "550px",
    left: "950px",
    bottom: "850px"
});

cafe.appendChild(coupleSpeech);


/* 커피 여자 손님 말풍선 종료 후 커플 등장 */

casualConflictSpeech.addEventListener("animationend", (event) => {

    if (event.animationName !== "speechDisappear") return;
    if (currentStep !== 27) return;

    currentStep = 28;
    isAnimating = true;

    setTimeout(() => {

        customerCouple.style.opacity = "1";
        customerCouple.style.left = "850px";
        customerCouple.style.top = "230px";

    }, 1000);

    /* 등장 완료 후 윤곽선 반짝임 */

    setTimeout(() => {

        currentStep = 29;
        isAnimating = false;

        customerCouple.style.pointerEvents = "auto";
        customerCouple.style.cursor = "pointer";

        customerCouple.classList.add("clickable");

    }, 2800);

});


/* 커플 클릭 시 말풍선 등장 */

customerCouple.addEventListener("click", () => {

    if (currentStep !== 29) return;
    if (isAnimating) return;

    customerCouple.classList.remove("clickable");

    customerCouple.style.pointerEvents = "none";
    customerCouple.style.cursor = "default";

    currentStep = 30;
    isAnimating = true;

    coupleSpeech.classList.remove("hide");
    coupleSpeech.classList.add("show");

    setTimeout(() => {

        isAnimating = false;

    }, 600);

});


/* 스크롤하면 커플 말풍선 사라짐 */

window.addEventListener("wheel", (event) => {

    if (currentStep !== 30) return;
    if (isAnimating || !wheelReady) return;
    if (event.deltaY <= 0) return;

    event.preventDefault();
    event.stopImmediatePropagation();

    currentStep = 31;
    isAnimating = true;
    wheelReady = false;

    coupleSpeech.classList.remove("show");
    coupleSpeech.classList.add("hide");

    clearTimeout(wheelTimer);

    wheelTimer = setTimeout(() => {

        wheelReady = true;

    }, 250);

    setTimeout(() => {

        isAnimating = false;

    }, 1200);

}, {
    capture: true,
    passive: false
});

/* ================================= */
/* 커플 크기 및 등장 애니메이션 수정 */
/* ================================= */

Object.assign(customerCouple.style, {
    width: "275px",
    left: "700px",
    top: "40px",
    transition: `
        opacity 0.8s ease-in-out,
        left 1.6s ease-in-out,
        top 1.6s ease-in-out
    `
});


/* 커플 등장 시 출입문에서 안쪽으로 이동 */



/* ================================= */
/* 커플 손님 퇴장 애니메이션 */
/* ================================= */

coupleSpeech.addEventListener("animationend", (event) => {

    if (event.animationName !== "speechDisappear") return;
    if (currentStep !== 31) return;

    currentStep = 32;
    isAnimating = true;

    /* 0.3초 후 뒤돌기 */

    setTimeout(() => {

        customerCouple.style.transition =
            "transform 0.2s ease-in-out";

        customerCouple.style.transform =
            "scaleX(-1)";

    }, 300);


    /* 출입문 방향으로 이동 */

    setTimeout(() => {

        customerCouple.style.transition = `
            left 1.6s ease-in-out,
            top 1.6s ease-in-out,
            opacity 1.6s ease-in-out
        `;

        customerCouple.style.left = "700px";
        customerCouple.style.top = "40px";
        customerCouple.style.opacity = "0";

    }, 500);


    /* 퇴장 완료 */

    setTimeout(() => {

        customerCouple.style.visibility = "hidden";

        currentStep = 33;
        isAnimating = false;

    }, 2100);

});

/* ================================= */

/* ================================= */


/* 개발용 단축키: 오후 3시 이후 */
function prepareConflictShortcut() {
    [baristaOutlineTimer, casualOutlineTimer, studyOutlineTimer,
     femaleStudyTimer, maleReadingTimer, afternoonReadyTimer,
     femaleOutlineTimer, wheelTimer].forEach(clearTimeout);
    stopCustomerWalk();
    if (studyAnimationFrame !== null) {
        cancelAnimationFrame(studyAnimationFrame);
        studyAnimationFrame = null;
    }
    intro.classList.add("hide");
    customerIntro.classList.remove("show");
    customerIntro.classList.add("hide");
    shortageIntro.style.opacity = "0";
    conflictIntro.style.opacity = "0";
    [baristaSpeech, baristaSpeech02, customerSpeech01, customerSpeech02,
     customerStudySpeech, femaleStudySpeech, casualConflictSpeech, coupleSpeech]
        .forEach(el => el.classList.remove("show", "hide"));
    barista.classList.remove("walking", "clickable");
    barista.src = "image/barista_idle.png";
    Object.assign(barista.style, {left:"330px", top:"240px", opacity:"1", transform:"scaleX(1)"});
    customerCasual.classList.remove("walking");
    customerCasual.classList.add("hide");
    customerStudy.classList.remove("walking");
    customerStudy.classList.add("hide");
    customerStudy.style.opacity = "0";
    tableSmall.classList.add("occupied");
    tableSet.classList.add("occupied");
    [customerCasualSeated, customerStudySeated].forEach(el => {
        el.classList.remove("clickable");
        el.classList.add("show");
    });
    femaleStudySeated.classList.remove("clickable");
    femaleStudySeated.style.pointerEvents = "none";
    femaleStudySeated.style.cursor = "default";
    [tableSofa, tableWindow, femaleStudySeated, maleReadingSeated].forEach(el => el.style.transition = "none");
    tableSofa.style.opacity = "0";
    tableWindow.style.opacity = "0";
    femaleStudySeated.style.opacity = "1";
    maleReadingSeated.style.opacity = "1";
    darkOverlay.style.transition = "none";
    darkOverlay.classList.add("light_on");
    clockArea.style.transition = "none";
    clockArea.classList.remove("fade_out");
    clockArea.classList.add("show", "instant");
    changeTime("image/clock_03_pm.png", "image/PM_03_00.png", "PM 03:00");
    customerCouple.classList.remove("clickable");
    Object.assign(customerCouple.style, {transition:"none", visibility:"visible", width:"275px", left:"700px", top:"40px", opacity:"0", transform:"scaleX(1)", pointerEvents:"none", cursor:"default"});
    void cafe.offsetWidth;
    [tableSofa, tableWindow, femaleStudySeated, maleReadingSeated].forEach(el => el.style.transition = "opacity 0.7s ease-in-out");
    darkOverlay.style.transition = "";
    clockArea.style.transition = "";
    clockArea.classList.remove("instant");
    customerCouple.style.transition = "opacity 0.8s ease-in-out, left 1.6s ease-in-out, top 1.6s ease-in-out";
    isAnimating = false;
    wheelReady = true;
}
window.addEventListener("keydown", event => {
    if (!/^[1-6]$/.test(event.key) || event.repeat || event.metaKey || event.ctrlKey || event.altKey || isAnimating) return;
    event.preventDefault();
    prepareConflictShortcut();
    if (event.key === "1") {
        changeTime("image/clock_02_pm.png", "image/PM_02_00.png", "PM 02:00");
        startConflictScene();
    } else if (event.key === "2") {
        currentStep = 22;
        activateFemaleStudyOutline();
    } else if (event.key === "3") {
        currentStep = 25;
        customerCasualSeated.classList.add("clickable");
    } else if (event.key === "4") {
        currentStep = 28;
        isAnimating = true;
        setTimeout(() => {
            Object.assign(customerCouple.style, {opacity:"1", left:"850px", top:"230px"});
        }, 300);
        setTimeout(() => {
            currentStep = 29;
            isAnimating = false;
            customerCouple.style.pointerEvents = "auto";
            customerCouple.style.cursor = "pointer";
            customerCouple.classList.add("clickable");
        }, 2100);
    } else if (event.key === "5") {
        customerCouple.style.transition = "none";
        Object.assign(customerCouple.style, {left:"850px", top:"230px", opacity:"1"});
        currentStep = 30;
        coupleSpeech.classList.add("show");
    } else {
        customerCouple.style.visibility = "hidden";
        currentStep = 33;
    }
});

/* ================================= */
/* 오후 3시 : 바리스타 세 번째 말풍선 */
/* ================================= */

const baristaSpeech03 = document.createElement("img");

baristaSpeech03.id = "barista_speech_03";
baristaSpeech03.src = "image/speech_barista_03.png";

baristaSpeech03.classList.add("customer_speech");

Object.assign(baristaSpeech03.style, {
    width: "600px",
    left: "490px",
    top: "205px"
});

cafe.appendChild(baristaSpeech03);


/* 커플 퇴장 완료 후 바리스타 반짝임 */

let finalBaristaTimer = null;

function checkFinalBarista() {

    if (currentStep !== 33 || isAnimating) return;

    currentStep = 34;

    finalBaristaTimer = setTimeout(() => {

        if (currentStep !== 34) return;

        barista.classList.add("clickable");

    }, 1000);

}

setInterval(checkFinalBarista, 100);


/* 바리스타 클릭 시 말풍선 등장 */

barista.addEventListener("click", () => {

    if (currentStep !== 34) return;
    if (isAnimating) return;
    if (!barista.classList.contains("clickable")) return;

    barista.classList.remove("clickable");

    currentStep = 35;
    isAnimating = true;

    baristaSpeech03.classList.remove("hide");
    baristaSpeech03.classList.add("show");

    setTimeout(() => {

        isAnimating = false;

    }, 600);

});


/* 스크롤하면 말풍선 사라짐 */

window.addEventListener("wheel", (event) => {

    if (currentStep !== 35) return;
    if (isAnimating || !wheelReady) return;
    if (event.deltaY <= 0) return;

    event.preventDefault();
    event.stopImmediatePropagation();

    currentStep = 36;
    isAnimating = true;
    wheelReady = false;

    baristaSpeech03.classList.remove("show");
    baristaSpeech03.classList.add("hide");

    clearTimeout(wheelTimer);

    wheelTimer = setTimeout(() => {

        wheelReady = true;

    }, 250);

    setTimeout(() => {

        isAnimating = false;

    }, 1200);

}, {
    capture: true,
    passive: false
});


/* 단축키 사용 시 새 말풍선 초기화 */

window.addEventListener("keydown", (event) => {

    if (!/^[1-6]$/.test(event.key)) return;
    if (isAnimating || event.repeat) return;
    if (event.metaKey || event.ctrlKey || event.altKey) return;

    clearTimeout(finalBaristaTimer);

    baristaSpeech03.classList.remove("show", "hide");
    barista.classList.remove("clickable");

}, {
    capture: true
});

/* ================================= */
/* 바리스타 네 번째 말풍선 */
/* ================================= */

const baristaSpeech04 = document.createElement("img");

baristaSpeech04.id = "barista_speech_04";
baristaSpeech04.src = "image/speech_barista_04.png";

baristaSpeech04.classList.add("customer_speech");

Object.assign(baristaSpeech04.style, {
    width: "500px",
    left: "490px",
    top: "205px"
});

cafe.appendChild(baristaSpeech04);


/* 세 번째 말풍선이 사라지면 자동 등장 */

baristaSpeech03.addEventListener("animationend", (event) => {

    if (event.animationName !== "speechDisappear") return;
    if (currentStep !== 36) return;

    currentStep = 37;
    isAnimating = true;

    baristaSpeech04.classList.remove("hide");
    baristaSpeech04.classList.add("show");

});


/* 네 번째 말풍선 등장 완료 */

baristaSpeech04.addEventListener("animationend", (event) => {

    if (event.animationName === "speechAppear" && currentStep === 37) {

        isAnimating = false;

    }

});


/* 스크롤하면 네 번째 말풍선 사라짐 */

window.addEventListener("wheel", (event) => {

    if (currentStep !== 37) return;
    if (isAnimating || !wheelReady) return;
    if (event.deltaY <= 0) return;

    event.preventDefault();
    event.stopImmediatePropagation();

    currentStep = 38;
    isAnimating = true;
    wheelReady = false;

    baristaSpeech04.classList.remove("show");
    baristaSpeech04.classList.add("hide");

    clearTimeout(wheelTimer);

    wheelTimer = setTimeout(() => {

        wheelReady = true;

    }, 250);

    setTimeout(() => {

        isAnimating = false;

    }, 1200);

}, {
    capture: true,
    passive: false
});

/* ================================= */
/* SCENE 05 : PM 09:00 */
/* ================================= */

const nightClockImage = new Image();
nightClockImage.src = "image/clock_09_pm.png";

const nightTimeImage = new Image();
nightTimeImage.src = "image/PM_09_00.png";


baristaSpeech04.addEventListener("animationend", (event) => {

    if (event.animationName !== "speechDisappear") return;
    if (currentStep !== 38) return;

    currentStep = 39;
    isAnimating = true;

    /* 기존 시계와 시간 페이드아웃 */

    clockArea.classList.remove("instant", "show");
    clockArea.style.transition = "opacity 0.8s ease-in-out";
    clockArea.style.opacity = "0";


    /* 오후 9시로 이미지 교체 */

    setTimeout(() => {

        changeTime(
            "image/clock_09_pm.png",
            "image/PM_09_00.png",
            "PM 09:00"
        );

    }, 800);


    /* 새로운 시계와 시간 페이드인 */

    setTimeout(() => {

        clockArea.style.opacity = "1";

    }, 1000);


    /* 전환 완료 */

    setTimeout(() => {

        clockArea.classList.remove("fade_out");
        clockArea.classList.add("show");

        clockArea.style.opacity = "";
        clockArea.style.transition = "";

        currentStep = 40;
        isAnimating = false;

    }, 1800);

});

/* ================================= */
/* 밤 카페 배경 전환 */
/* ================================= */

const nightBackground = document.createElement("img");

nightBackground.src = "image/cafe_background_night.png";
nightBackground.id = "night_background";

Object.assign(nightBackground.style, {
    position: "absolute",
    left: "0px",
    top: "0px",
    width: "1920px",
    height: "1080px",
    zIndex: "1",
    opacity: "0",
    pointerEvents: "none",
    transition: "opacity 1.8s ease-in-out"
});

cafe.appendChild(nightBackground);


/* 마지막 바리스타 말풍선 종료 후 배경 전환 */

baristaSpeech04.addEventListener("animationend", (event) => {

    if (event.animationName !== "speechDisappear") return;
    if (currentStep !== 38 && currentStep !== 39) return;

    nightBackground.style.opacity = "1";

});

/* ================================= */
/* 오후 9시 : 손님 순차 자동 퇴장 */
/* ================================= */

let nightCustomerExitTimer = null;

function clearNightCustomers() {

    if (currentStep !== 40 || isAnimating) return;

    currentStep = 41;
    isAnimating = true;

    const tablePairs = [
        [customerCasualSeated, tableSmall],
        [maleReadingSeated, tableWindow],
        [femaleStudySeated, tableSofa],
        [customerStudySeated, tableSet]
    ];

    nightCustomerExitTimer = setTimeout(() => {

        if (currentStep !== 41) return;

        tablePairs.forEach(([occupied, empty], index) => {

            setTimeout(() => {

                if (currentStep !== 41) return;

                occupied.classList.remove("clickable");

                occupied.style.pointerEvents = "none";
                occupied.style.transition =
                    "opacity 0.7s ease-in-out";

                occupied.style.opacity = "1";

                empty.style.transition = "none";
                empty.style.opacity = "0";

                empty.classList.remove("occupied");
                empty.style.visibility = "visible";

                requestAnimationFrame(() => {
                    requestAnimationFrame(() => {

                        empty.style.transition =
                            "opacity 0.7s ease-in-out";

                        occupied.style.opacity = "0";
                        empty.style.opacity = "1";

                    });
                });

                setTimeout(() => {

                    if (currentStep !== 41) return;

                    occupied.classList.remove("show");
                    occupied.style.visibility = "hidden";
                    empty.style.opacity = "1";

                    if (index === tablePairs.length - 1) {

                        currentStep = 42;
                        isAnimating = false;

                    }

                }, 750);

            }, index * 1200);

        });

    }, 1000);

}

setInterval(clearNightCustomers, 100);

/* ================================= */
/* 카페의 하루 마무리 */
/* ================================= */

const closingText = document.createElement("img");

closingText.id = "closing_text";
closingText.src = "image/text_cafe_closing.png";

Object.assign(closingText.style, {
    position: "absolute",
    width: "650px",
    height: "auto",
    left: "50%",
    top: "50%",
    transform: "translate(-50%, -50%)",
    zIndex: "110",
    opacity: "0",
    pointerEvents: "none",
    transition: "opacity 1s ease-in-out"
});

cafe.appendChild(closingText);


/* 모든 손님 퇴장 후 자동 마무리 */

function startClosingScene() {

    if (currentStep !== 42 || isAnimating) return;

    currentStep = 43;
    isAnimating = true;


    /* 빈 카페 1초 유지 후 화면 어두워짐 */

    setTimeout(() => {

        darkOverlay.style.transition =
            "opacity 1s ease-in-out";

        darkOverlay.classList.remove("light_on");
        darkOverlay.style.opacity = "0.65";

        clockArea.classList.remove("instant", "show");
        clockArea.style.transition =
            "opacity 1s ease-in-out";

        clockArea.style.opacity = "0";

    }, 1000);


    /* 중앙 마무리 멘트 등장 */

    setTimeout(() => {

        closingText.style.opacity = "1";

    }, 2000);


    /* 멘트 2초 유지 후 사라짐 */

    setTimeout(() => {

        closingText.style.opacity = "0";

    }, 4000);


    /* 마무리 연출 완료 */

    setTimeout(() => {

        currentStep = 44;
        isAnimating = false;

    }, 5000);

}

setInterval(startClosingScene, 100);

/* ================================= */
/* 카페의 하루 : 회고 멘트 */
/* ================================= */

const reflectionText = document.createElement("img");

reflectionText.id = "reflection_text";
reflectionText.src = "image/text_cafe_reflection.png";

Object.assign(reflectionText.style, {
    position: "absolute",
    width: "700px",
    height: "auto",
    left: "50%",
    top: "50%",
    transform: "translate(-50%, -50%)",
    zIndex: "110",
    opacity: "0",
    pointerEvents: "none",
    transition: "opacity 1s ease-in-out"
});

cafe.appendChild(reflectionText);


/* 마무리 멘트 종료 후 자동 등장 */

function startReflectionScene() {

    if (currentStep !== 44 || isAnimating) return;

    currentStep = 45;
    isAnimating = true;


    /* 회고 멘트 등장 */

    setTimeout(() => {

        reflectionText.style.opacity = "1";

    }, 500);


    /* 회고 멘트 사라짐 */

    setTimeout(() => {

        reflectionText.style.opacity = "0";

    }, 3500);


    /* 회고 연출 완료 */

    setTimeout(() => {

        currentStep = 46;
        isAnimating = false;

    }, 4500);

}

setInterval(startReflectionScene, 100);

/* ================================= */
/* 마지막 질문 및 Replay the Day */
/* ================================= */

const finalQuestionText = document.createElement("img");

finalQuestionText.id = "final_question_text";
finalQuestionText.src = "image/text_final_question.png";

Object.assign(finalQuestionText.style, {
    position: "absolute",
    width: "600px",
    height: "auto",
    left: "50%",
    top: "50%",
    transform: "translate(-50%, -50%)",
    zIndex: "110",
    opacity: "0",
    pointerEvents: "none",
    transition: "opacity 1s ease-in-out"
});

cafe.appendChild(finalQuestionText);


/* Replay the Day 버튼 */

const replayButton = document.createElement("img");

replayButton.id = "replay_button";
replayButton.src = "image/button_replay_the_day.png";
replayButton.alt = "Replay the Day";

Object.assign(replayButton.style, {
    position: "absolute",
    width: "210px",
    height: "auto",
    left: "50%",
    bottom: "175px",
    transform: "translateX(-50%)",
    zIndex: "120",
    opacity: "0",
    cursor: "pointer",
    pointerEvents: "none",
    userSelect: "none",
    transition: "opacity 0.8s ease-in-out"
});

cafe.appendChild(replayButton);


/* 회고 멘트 종료 후 마지막 질문 등장 */

function startFinalQuestionScene() {

    if (currentStep !== 46 || isAnimating) return;

    currentStep = 47;
    isAnimating = true;


    /* 마지막 질문 페이드인 */

    setTimeout(() => {

        finalQuestionText.style.opacity = "1";

    }, 500);


    /* Replay 버튼 등장 */

    setTimeout(() => {

        replayButton.style.opacity = "1";
        replayButton.style.pointerEvents = "auto";

    }, 4500);


    /* Replay 버튼 반짝임 시작 */

    setTimeout(() => {

        replayButton.style.animation =
            "scrollBlink 1.8s ease-in-out infinite";

        currentStep = 48;
        isAnimating = false;

    }, 5300);

}

setInterval(startFinalQuestionScene, 100);


/* Replay 버튼 클릭 시 처음부터 다시 시작 */

replayButton.addEventListener("click", () => {

    window.location.reload();

});