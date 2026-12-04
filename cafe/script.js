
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

baristaSpeech02.style.width = "440px";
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
/* 개발용 장면 스킵 단축키 */
/* ================================= */

window.addEventListener("keydown", (event) => {

    if (isAnimating) return;

    if (!["1", "2", "3", "4", "5", "6", "7", "8"].includes(event.key)) {

        return;
    }


    /* 기존 타이머 초기화 */

    clearTimeout(baristaOutlineTimer);
    clearTimeout(casualOutlineTimer);
    clearTimeout(studyOutlineTimer);
    clearTimeout(wheelTimer);

    stopCustomerWalk();

    if (studyAnimationFrame !== null) {

        cancelAnimationFrame(studyAnimationFrame);

        studyAnimationFrame = null;
    }


    /* 인트로 숨기기 */

    intro.classList.add("hide");

    customerIntro.classList.remove("show");
    customerIntro.classList.add("hide");


    /* 모든 말풍선 초기화 */

    baristaSpeech.classList.remove("show", "hide");

    baristaSpeech02.classList.remove("show", "hide");

    customerSpeech01.classList.remove("show", "hide");

    customerSpeech02.classList.remove("show", "hide");

    customerStudySpeech.classList.remove("show", "hide");


    /* 조명 켜기 */

    darkOverlay.classList.add("light_on");

    clockArea.classList.remove("fade_out");
    clockArea.classList.add("show", "instant");


    /* 바리스타 배치 */

    barista.classList.remove("walking", "clickable");

    barista.src = "image/barista_idle.png";

    barista.style.left = "330px";
    barista.style.top = "240px";
    barista.style.opacity = "1";

    barista.style.transform = "scaleX(1)";


    /* 여자 손님 초기화 */

    customerCasual.classList.remove("walking");
    customerCasual.classList.add("hide");

    customerCasualSeated.classList.remove(
        "show",
        "clickable"
    );


    /* 남학생 초기화 */

    customerStudy.classList.remove("walking");
    customerStudy.classList.add("hide");

    customerStudy.style.opacity = "0";

    customerStudySeated.classList.remove(
        "show",
        "clickable"
    );


    /* 빈 테이블 복구 */

    tableSmall.classList.remove("occupied");
    tableSet.classList.remove("occupied");


    /* 시간 설정 */

    if (event.key === "1" || event.key === "2") {

        changeTime(

            "image/clock_09_am.png",
            "image/AM_09_00.png",
            "AM 09:00"

        );

    } else {

        changeTime(

            "image/clock_11_am.png",
            "image/AM_11_00.png",
            "AM 11:00"

        );
    }


    /* 1 : 카페 오픈 */

    if (event.key === "1") {

        barista.src = "image/barista_arrival.png";

        barista.style.left = "";
        barista.style.top = "";
        barista.style.opacity = "";
        barista.style.transform = "";

        currentStep = 1;
    }


    /* 2 : 바리스타 등장 완료 */

    if (event.key === "2") {

        barista.classList.add("clickable");

        currentStep = 2;
    }


    /* 3~8 : 여자 손님 착석 */

    if (["3", "4", "5", "6", "7", "8"].includes(event.key)) {

        tableSmall.classList.add("occupied");

        customerCasualSeated.classList.add("show");

        currentStep = 11;
    }


    /* 3 : 여자 손님 클릭 직전 */

    if (event.key === "3") {

        customerCasualSeated.classList.add("clickable");

        currentStep = 8;
    }


    /* 4, 5 : 남학생 입장 직전 */

    if (event.key === "4" || event.key === "5") {

        currentStep = 11;
    }


    /* 6~8 : 남학생 착석 완료 */

    if (["6", "7", "8"].includes(event.key)) {

        tableSet.classList.add("occupied");

        customerStudySeated.classList.add("show");

        currentStep = 13;
    }


    /* 6 : 남학생 클릭 직전 */

    if (event.key === "6") {

        activateStudyOutline();
    }


    /* 7 : 바리스타 두 번째 말풍선 등장 직전 */

    if (event.key === "7") {

        currentStep = 15;
    }


    /* 8 : 바리스타 두 번째 말풍선 등장 */

    if (event.key === "8") {

        currentStep = 16;

        baristaSpeech02.classList.add("show");
    }


    clockArea.classList.remove("instant");

    isAnimating = false;

    wheelReady = true;

});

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
/* 개발용 단축키 9 : 오후 2시 전환 */
/* ================================= */

window.addEventListener("keydown", (event) => {

    if (event.key !== "9") return;

    if (isAnimating) return;


    /* 기존 오전 11시 장면 구성 */

    window.dispatchEvent(

        new KeyboardEvent("keydown", {

            key: "7"

        })

    );


    /* 오후 2시 장면 전환 실행 */

    startAfternoonScene();

});


/* 기존 단축키 사용 시 인트로 초기화 */

window.addEventListener("keydown", (event) => {

    if (isAnimating) return;

    if (!["1", "2", "3", "4", "5", "6", "7", "8"].includes(event.key)) {

        return;
    }

    shortageIntro.style.opacity = "0";

});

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