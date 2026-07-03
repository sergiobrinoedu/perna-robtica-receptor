radio.onReceivedNumber(function (receivedNumber) {
	
})
radio.onReceivedString(function (receivedString) {
    if (receivedString == "esquerda") {
        SuperBit.MotorRun(SuperBit.enMotors.M1, 43)
        basic.pause(100)
        SuperBit.MotorRun(SuperBit.enMotors.M1, 0)
    }
    if (receivedString == "direita") {
        SuperBit.MotorRun(SuperBit.enMotors.M1, -43)
        basic.pause(100)
        SuperBit.MotorRun(SuperBit.enMotors.M1, 0)
    }
    if (receivedString == "cima") {
        SuperBit.Servo(SuperBit.enServo.S1, 142)
        basic.pause(100)
        SuperBit.Servo(SuperBit.enServo.S1, 0)
    }
    if (receivedString == "baixo") {
        SuperBit.Servo(SuperBit.enServo.S1, -142)
        basic.pause(100)
        SuperBit.Servo(SuperBit.enServo.S1, 0)
    } else {
        SuperBit.Servo(SuperBit.enServo.S1, 0)
    }
})
radio.setGroup(1)
basic.showString("Iniciando....")
basic.forever(function () {
	
})
