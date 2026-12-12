/**
 * Single data file for portfolio contact links, ongoing work, and completed projects.
 * To add a new completed project, append an object to window.PROJECTS.
 */
window.SITE_CONFIG = {
  phone: "+91 6383920345",
  phoneHref: "tel:+916383920345",
  email: "rishikeshrsq@gmail.com",
  githubUrl: "https://github.com/RISHIKESH317",
  linkedinUrl: "https://www.linkedin.com/in/rishikesh-s-a0215a365/",
  resumePdfPath: "assets/Rishikesh_S_Resume.pdf"
};

window.ONGOING_PROJECT = {
  title: "VEGA RISC-V Learning and Development Platform | C-DAC (Ongoing)",
  status: "Ongoing",
  collaboration: "Active development in collaboration with C-DAC (regular technical review meetings)",
  summary:
    "Working on the development of a unified learning and development platform for VEGA RISC-V microcontrollers in collaboration with C-DAC. This is an active, ongoing development effort involving regular technical discussions and meetings with the C-DAC team to review progress, clarify technical requirements, and coordinate hardware-firmware integration.",
  contributions: [
    "Developing a custom modular trainer kit with the VEGA SoC integrated directly onto a custom carrier PCB, rather than using the complete VEGA development board.",
    "Integrating GPIO peripherals and communication protocols such as UART, SPI and I2C for practical hardware experimentation.",
    "Working on multi-frequency clock support with 100 MHz, 50 MHz and 25 MHz operating configurations.",
    "Developing server-based OTA firmware programming using ESP32-S3 for wireless firmware transfer to VEGA SoCs.",
    "Integrating hardware with a web-based IDE for firmware development, compilation, binary generation and programming.",
    "Working on hardware and firmware integration to build a unified learning and development environment for VEGA RISC-V platforms.",
    "Maintaining regular technical discussions and meetings with the C-DAC team to review progress, discuss technical requirements and coordinate ongoing development."
  ]
};

window.PROJECTS = [
  {
    id: "vega-edulink",
    title: "VEGA EDULINK – Web IDE & OTA Programming Kit",
    target: "VEGA ARIES V2 (RISC-V) + ESP32-S3",
    category: "hardware-iot",
    categoryLabel: "Firmware & Hardware",
    problem:
      "Students working with VEGA RISC-V boards often need separate local toolchain setups and wired cables to compile, flash, and test peripheral circuits.",
    built:
      "A student learning and programming kit combining VEGA ARIES V2 trainer kits (GPIO and protocol experiments), a custom carrier PCB, and an ESP32-S3 wireless OTA programming gateway.",
    hardware:
      "VEGA ARIES V2 (THEJAS32 RISC-V), ESP32-S3, custom carrier PCB, FT230X USB-UART, AT25SF161 SPI Flash, DS1302 RTC, 16x2 I2C LCD, 7-segment & dot-matrix displays",
    software:
      "Embedded C / C++, WiFiManager, LittleFS, EspUsbHost, XMODEM-CRC (CRC16-CCITT with ACK retries), SHA-256 verification, UART, SPI, I2C",
    contribution:
      "Developed VEGA ARIES V2 trainer kit firmware for GPIO and peripheral interfacing, built ESP32-S3 OTA gateway firmware with Wi-Fi Manager and XMODEM-CRC transfer, and integrated USB Host and direct UART programming on hardware.",
    githubUrl: "https://github.com/RISHIKESH317/VEGA-EDULINK",
    liveUrl: "https://vega-web-ide.vercel.app/"
  },
  {
    id: "pico2-bot",
    title: "Autonomous Maze Solver Robot (pico2-bot)",
    target: "Raspberry Pi Pico 2 (RP2350)",
    category: "robotics",
    categoryLabel: "Robotics",
    problem:
      "Autonomous maze navigation requires accurate wall detection at turns and junctions along with reliable motor control and clean power distribution.",
    built:
      "A compact autonomous micromouse robot built on the Raspberry Pi Pico 2 using three VL6180X Time-of-Flight sensors and encoder-equipped DC motors. Won Maze Solver at YUGAM 2026.",
    hardware:
      "Raspberry Pi Pico 2 (RP2350, dual-core ARM Cortex-M33), 3x VL6180X ToF sensors (front, left, right), MX1616H motor driver, 2x N20 DC motors with quadrature encoders, 7.4V Li-ion battery",
    software:
      "C / Embedded C, Right-Hand Wall Following navigation algorithm (plus a 16x16 Flood Fill BFS module in maze.h), GPIO, motor control",
    contribution:
      "Wrote the navigation firmware using the Right-Hand Wall Following algorithm, assembled and soldered the motor driver, sensors, and power wiring, and fixed hardware issues during testing.",
    githubUrl: "https://github.com/RISHIKESH317/pico2-bot"
  },
  {
    id: "atmega2560-drivers",
    title: "Bare-Metal Peripheral Driver Library – ATmega2560",
    target: "ATmega2560 (AVR)",
    category: "firmware",
    categoryLabel: "Bare-Metal Drivers",
    problem:
      "High-level board libraries abstract away register configuration, timer prescalers, and interrupt mechanics needed for predictable embedded firmware.",
    built:
      "A modular register-level driver library (GPIO, Timer0/Timer1, hardware and bit-banged UART) and an ADC data acquisition app showing raw ADC values (0000–1023) and voltage (0.00V–5.00V) on dual 4-digit 7-segment displays.",
    hardware:
      "ATmega2560, potentiometer (ADC0), dual 4-digit 7-segment displays, 4x4 keypad",
    software:
      "Embedded C / C++, direct AVR register access (DDRx/PORTx/PINx, TCCR0/1, ADMUX, ADCSRA), Timer1 CTC interrupts, bit-banged UART/I2C, Microchip Studio, Proteus, Wokwi",
    contribution:
      "Developed GPIO, Timer (Normal, CTC, Fast PWM, Phase Correct PWM), ADC, and UART drivers from scratch and implemented interrupt-driven ADC acquisition and bit-banged communication without external libraries.",
    githubUrl: "https://github.com/RISHIKESH317/Atmega-2560"
  },
  {
    id: "stm32f401re-bitbang",
    title: "Bit-Banged UART & SPI Drivers – STM32F401RE",
    target: "STM32F401RE (ARM Cortex-M4)",
    category: "firmware",
    categoryLabel: "Bare-Metal Drivers",
    problem:
      "Implementing serial protocols directly on GPIO pins without HAL or hardware peripheral blocks tests low-level register control and precise bit timing.",
    built:
      "Register-level software UART (configurable baud rates) and software SPI (Mode 0 and Mode 1) running on GPIO pins timed by STM32 hardware timers.",
    hardware:
      "STM32F401RE, Oscilloscope, Logic Analyzer",
    software:
      "Embedded C, direct register programming (RCC_AHB1ENR, GPIO_MODER, GPIO_ODR, TIM9, TIM10), STM32CubeIDE",
    contribution:
      "Wrote the bare-metal GPIO and timer configuration (TIM9 for UART bit duration and TIM10 for SPI clock edges) and verified serial waveforms with no HAL or vendor communication drivers.",
    githubUrl: "https://github.com/RISHIKESH317/STM32F401RE-Programs"
  },
  {
    id: "rtc-lcd-clock",
    title: "RTC & LCD-Based Digital Clock – ATmega2560",
    target: "ATmega2560 (AVR, 16 MHz)",
    category: "firmware",
    categoryLabel: "Bare-Metal Drivers",
    problem:
      "Maintaining real-time clock data and user-editable settings on bare metal requires reliable open-drain I2C signaling, BCD conversion, and responsive input handling.",
    built:
      "A DS1307 RTC digital clock and calendar with a 16x2 LCD display cycling between time/day and date views, plus push-button controls to set time, date, and day.",
    hardware:
      "ATmega2560, DS1307 RTC module, 16x2 character LCD, push buttons",
    software:
      "Embedded C (avr-gcc + Makefile), register-level bit-banged open-drain I2C (100 kHz), DS1307 BCD driver with Clock Halt check, LCD driver",
    contribution:
      "Implemented the bit-banged I2C driver, DS1307 RTC driver, 16x2 LCD routines, and push-button state machine for normal display and time/date/day configuration.",
    githubUrl: "https://github.com/RISHIKESH317/RTC-LCD-Based-Digital-Clock-ATmega2560"
  },
  {
    id: "keypad-multi-display",
    title: "Keypad-Controlled Multi-Display – ATmega2560",
    target: "ATmega2560 (AVR)",
    category: "firmware",
    categoryLabel: "Bare-Metal Drivers",
    problem:
      "Scanning a matrix keypad while driving both a 7-segment display and an 8x8 LED dot-matrix display requires coordinated port-level I/O and buffer flushing.",
    built:
      "Bare-metal AVR firmware that scans a 4x4 keypad and displays digits (0–9) and letters (A–Z) across an 8x8 LED dot-matrix display and a 7-segment display.",
    hardware:
      "ATmega2560, 4x4 matrix keypad, 8x8 LED dot-matrix display, 7-segment display",
    software:
      "Embedded C, direct AVR port register control (DDRx/PORTx/PINx across Ports A, C, D, F, K, L), custom character bitmaps",
    contribution:
      "Implemented keypad row/column scanning, display blanking and buffer flushing, and lookup tables for both 7-segment and 8x8 dot-matrix patterns.",
    githubUrl: "https://github.com/RISHIKESH317/Keypad-controlled-multi-display"
  }
];
