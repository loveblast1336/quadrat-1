function stop () {
    drive(0, 0)
    basic.pause(200)
}
input.onButtonPressed(Button.A, function () {
    // 1. Move Forward for 2 seconds
    drive(driveSpeed, driveSpeed)
    basic.pause(2000)
    stop()
    // 2. Turn Left (180 degrees to face home)
    // Left motor stays still or goes back, Right motor goes forward
    drive(0, driveSpeed)
    basic.pause(turnTime)
    stop()
    // 3. Move back to the starting point
    drive(driveSpeed, driveSpeed)
    basic.pause(2000)
    stop()
    basic.showIcon(IconNames.House)
})
// Adjust this until the robot makes a perfect 180-degree turn
function drive (left: number, right: number) {
    // If speed is positive, move forward. If negative, move backward.
    // This assumes P0/P1 control the left motor and P8/P12 control the right.
    pins.analogWritePin(AnalogPin.P0, left)
    pins.analogWritePin(AnalogPin.P8, right)
}
let turnTime = 0
let driveSpeed = 0
driveSpeed = 600
// Adjust this until the robot makes a perfect 180-degree turn
turnTime = 800
