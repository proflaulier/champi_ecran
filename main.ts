datalogger.onLogFull(function () {
    datalogger.deleteLog()
})
input.onButtonPressed(Button.A, function () {
    datalogger.deleteLog()
})
radio.onReceivedValue(function (name, value) {
    if (name == "humidite") {
        humidite = value
    }
    if (name == "temperature") {
        temperature = value
    }
    if (name == "tauxCO2") {
        tauxCO2 = value
    }
    if (name == "luminosite") {
        luminosite = value
    }
})
let luminosite = 0
let tauxCO2 = 0
let temperature = 0
let humidite = 0
radio.setGroup(48)
humidite = 0
temperature = 0
tauxCO2 = 0
luminosite = 0
grove.lcd_init()
grove.lcd_dispaly_on()
grove.lcd_clear()
grove.lcd_show_string("Salut les", 0, 0)
grove.lcd_show_string("champignon", 0, 1)
basic.pause(2000)
grove.lcd_clear()
basic.forever(function () {
    grove.lcd_show_string("Hum=" + humidite, 0, 0)
    grove.lcd_show_string("Tem=" + temperature, 8, 0)
    grove.lcd_show_string("CO2=" + tauxCO2, 0, 1)
    grove.lcd_show_string("Lux=" + luminosite, 8, 1)
    datalogger.log(
    datalogger.createCV("Humidite", humidite),
    datalogger.createCV("Temperature", temperature),
    datalogger.createCV("CO2", tauxCO2),
    datalogger.createCV("Luminosite", luminosite)
    )
    serial.writeLine("H=" + humidite + "/" + "T=" + temperature + "/" + "C=" + tauxCO2 + "-" + "L=" + luminosite)
    basic.pause(5000)
})
