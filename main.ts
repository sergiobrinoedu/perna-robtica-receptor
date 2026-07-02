radio.onReceivedNumber(function (receivedNumber) {
    motor_velocidade = receivedNumber
    if (motor_velocidade >= 0) {
        andar_frente()
    } else {
        andar_tras()
    }
})
function andar_tras () {
    SuperBit.Servo(SuperBit.enServo.S1, motor_velocidade)
    basic.pause(200)
}
function andar_frente () {
    SuperBit.Servo(SuperBit.enServo.S1, motor_velocidade)
    basic.pause(200)
}
let motor_velocidade = 0
radio.setGroup(1)
basic.forever(function () {
	
})
