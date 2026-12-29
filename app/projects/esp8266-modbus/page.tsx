import type { Metadata } from "next"
import { ModbusBuilder } from "@/components/modbus-builder"
import { Chain, Code, ProjectPage, Section } from "@/components/project-page"
import { Esp8266, Platform, PowerMeter, Transceiver } from "@/components/visuals/hardware"
import { repo } from "@/lib/site"

const intro = "Industrial meters talk over a pair of wires. This C++ library lets a small Wi-Fi board ask them questions."

export const metadata: Metadata = {
  title: "ESP8266 Modbus",
  description: intro,
  alternates: { canonical: "/projects/esp8266-modbus" },
}

export default function ModbusPage() {
  return (
    <ProjectPage slug="esp8266-modbus" intro={intro} links={[{ label: "Source code", href: repo("Esp8266_Modbus") }]}>
      <Section
        title="From the meter to one dashboard."
        text="An example: reading electricity use from every meter in a building, without someone walking around with a notebook."
      >
        <Chain
          parts={[
            { name: "Power meter", text: "Measures voltage, current and energy", art: <PowerMeter />, link: "Modbus RTU over RS485" },
            { name: "MAX485", text: "Turns RS485 into serial the board can read", art: <Transceiver />, link: "UART" },
            { name: "ESP8266", text: "Asks, checks the answer, sends it on", art: <Esp8266 />, link: "MQTT over Wi-Fi" },
            { name: "Central platform", text: "Keeps every reading in one place", art: <Platform /> },
          ]}
        />
        <p className="mt-5 max-w-3xl text-muted-foreground">
          The library handles the Modbus part, between the board and the meter. Sending over MQTT is the job of the
          program that uses it.
        </p>
      </Section>

      <Section title="Eight bytes to ask a question." text="Move the sliders and watch the real message change. The checksum lets the meter ignore anything the cable garbled.">
        <ModbusBuilder />
      </Section>

      <Section title="Three lines to use it.">
        <Code label="Reading three values from meter 1">{`ModbusRTU modbus(Serial, 9600);

uint8_t *data;
int size = modbus.holdingRegisterRead(1, 0x00, 3, &data); // meter 1, three values`}</Code>
      </Section>
    </ProjectPage>
  )
}
