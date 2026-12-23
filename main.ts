let valor = false
basic.forever(function () {
    if (maqueen.Ultrasonic(PingUnit.Centimeters) < 5) {
        maqueen.motorRun(maqueen.Motors.All, maqueen.Dir.CCW, 150)
        basic.pause(1000)
        maqueen.motorStop(maqueen.Motors.All)
    }
    if (maqueen.Ultrasonic(PingUnit.Centimeters) < 30) {
        valor = Math.randomBoolean()
        if (valor) {
            maqueen.motorRun(maqueen.Motors.M1, maqueen.Dir.CW, 140)
            maqueen.motorStop(maqueen.Motors.M2)
            basic.pause(500)
        } else {
            maqueen.motorStop(maqueen.Motors.M1)
            maqueen.motorRun(maqueen.Motors.M2, maqueen.Dir.CW, 140)
            basic.pause(500)
        }
    } else {
        maqueen.motorRun(maqueen.Motors.All, maqueen.Dir.CW, 140)
    }
})
