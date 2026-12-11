// Mission 3
function mission3() {
    taucheAb()

    minT = 100
    maxT = -100
    sumT = 0
    for (let index = 0; index < pausezeit; index++) {
        radio.sendValue(
            "temp",
            Math.round(t * 10)
        )
        if (t < minT) {
            minT = t
        }
        if (t > maxT) {
            maxT = t
        }
        sumT += t
        basic.pause(1000)
    }
    taucheAuf()
    radio.sendValue("tmin", Math.round(minT))
    radio.sendValue("tmax", Math.round(maxT))
    radio.sendValue("tavg", Math.round(sumT / pausezeit))
}
input.onGesture(Gesture.LogoUp, function () {
    missionAktiv = true
})
// Mission 1
function mission1 () {
    taucheAb()
    basic.pause(pausezeit * 1000)
    taucheAuf()
}
// Auftauchen
function taucheAuf () {
    nanins.write_position(nanins.NOSE_TAIL.nose, 128)
    basic.pause(100)
    nanins.write_position(nanins.NOSE_TAIL.nose, 128)
}
// Hilfsfunktion
function sollDruck () {
    return 1 + tiefeCM / 1000
}
// Mission 2
function mission2() {

        taucheAb()

        for (let index = 0; index < pausezeit; index++) {

            radio.sendValue(
                "temp",
                Math.round(
                    nanins.read_temp(
                        nanins.INSIDE_OUTSIDE.outside
                    ) * 10
                )
            )

            radio.sendValue(
                "druck",
                Math.round(
                    nanins.read_pressure(
                        nanins.INSIDE_OUTSIDE.outside
                    ) * 1000
                )
            )

            basic.pause(1000)
        }

        taucheAuf()
    }
// Abtauchen
function taucheAb () {
    targetPressure = sollDruck()
    nanins.write_v_max(nanins.NOSE_TAIL.nose, 20)
    nanins.write_v_max(nanins.NOSE_TAIL.tail, 20)
    while (nanins.read_pressure(nanins.INSIDE_OUTSIDE.outside) < targetPressure) {
        nanins.write_position(nanins.NOSE_TAIL.nose, -50)
        nanins.write_position(nanins.NOSE_TAIL.tail, -50)
        basic.pause(250)
    }
    nanins.write_position(nanins.NOSE_TAIL.nose, 0)
    nanins.write_position(nanins.NOSE_TAIL.tail, 0)
}
// Parameter empfangen
radio.onReceivedValue(function (name, value) {
    if (name == "mission") {
        mission = value
    }
    if (name == "tiefe") {
        tiefeCM = value
    }
    if (name == "pause") {
        pausezeit = value
    }
    if (name == "zeit") {
        maxZeit = value
    }
})
let targetPressure = 0
let missionAktiv = false
let sumT = 0
let t = 0
let maxT = 0
let minT = 0
let maxZeit = 0
let pausezeit = 0
let tiefeCM = 0
let mission = 0
radio.setGroup(2)
mission = 1
tiefeCM = 50
pausezeit = 0.2
maxZeit = 60
// Hauptprogramm
basic.forever(function () {
    if (missionAktiv) {
        basic.showIcon(IconNames.SmallDiamond)
        if (mission == 1) {
            mission1()
            basic.showString("M1")
        }
        if (mission == 2) {
            mission2()
            basic.showString("M2")
        }
        if (mission == 3) {
            mission3()
            basic.showString("M3")
        }
        basic.showIcon(IconNames.Yes)
        missionAktiv = false
    }
})
