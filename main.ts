let angle = 90
let angle_neutre = 90
let angle_min = 45
let angle_max = 145
let pas = 2
let pause_ms = 20
let radioGroup = 90
radio.setGroup(radioGroup)
basic.forever(function () {
    if (input.buttonIsPressed(Button.A)) {
        angle = angle + pas
        if (angle > angle_max) {
            angle = angle_max
        }
        radio.sendValue("A", angle)
        basic.pause(pause_ms)
    } else if (input.buttonIsPressed(Button.B)) {
        angle = angle - pas
        if (angle < angle_min) {
            angle = angle_min
        }
        radio.sendValue("B", angle)
        basic.pause(pause_ms)
    } else if (input.logoIsPressed()) {
        radio.sendValue("neutre", angle_neutre)
        angle = angle_neutre
        basic.pause(pause_ms)
    } else {
        basic.pause(pause_ms)
    }
})
