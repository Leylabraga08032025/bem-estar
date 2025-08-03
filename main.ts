let distancia = 0
let luz = 0
let umidade = 0

basic.forever(function () {
    distancia = sonar.ping(DigitalPin.P1, DigitalPin.P2, PingUnit.Centimeters)
    luz = pins.analogReadPin(AnalogPin.P0)
    umidade = pins.analogReadPin(AnalogPin.P3)

    if (distancia > 0 && distancia < 30) {
        basic.showString("Oi! Que bom te ver :)")
        music.playTone(262, music.beat(BeatFraction.Quarter))
    }

    if (luz < 100) {
        basic.showIcon(IconNames.Asleep)
        basic.showString("Está escuro. Está tudo bem?")
    }

    if (umidade < 300) {
        basic.showIcon(IconNames.SmallHeart)
        basic.showString("Hidrate-se!")
    }
})

input.onButtonPressed(Button.A, function () {
    basic.showString("Você nunca está sozinho. Estou com você.")
})
