import type { Metadata } from "next"
import { Chain, Code, ProjectPage, Section } from "@/components/project-page"
import { TemperatureCheck } from "@/components/temperature-check"
import { D6tSensor, Database, RaspberryPi } from "@/components/visuals/hardware"
import { ThermalPerson } from "@/components/visuals/thermal-person"
import { repo } from "@/lib/site"
import { bodyTemperature, readings } from "@/lib/thermal"

const intro = "A C and Python library that reads body temperature without touch, written during the COVID-19 pandemic."

export const metadata: Metadata = {
  title: "Omron D6T",
  description: intro,
  alternates: { canonical: "/projects/omron-d6t" },
}

export default function OmronPage() {
  return (
    <ProjectPage slug="omron-d6t" intro={intro} links={[{ label: "Source code", href: repo("Omron_D6T") }]}>
      <Section
        title="Check in, and check your temperature."
        text="How it was used: employees stop at the door in the morning, and their temperature is saved with the time they came in."
      >
        <Chain
          parts={[
            { name: "Employee", text: "Stops in front of the sensor", art: <ThermalPerson className="rounded-2xl" />, link: "Infrared" },
            { name: "Omron D6T-8L-09", text: "Reads eight spots, keeps the warmest", art: <D6tSensor />, link: "I2C" },
            { name: "Raspberry Pi", text: "Corrects the reading for the room", art: <RaspberryPi />, link: "Network" },
            { name: "Central database", text: "Who came in, when, and how warm", art: <Database /> },
          ]}
        />
      </Section>

      <Section title="Try the correction." text="This is the same formula as in the C code. I fitted it with linear regression on readings compared with a real thermometer.">
        <TemperatureCheck />
      </Section>

      <Section title="Checked against a thermometer." text="Some of the pairs I measured in different rooms, in °C.">
        <div className="tile overflow-x-auto p-4 sm:p-8">
          <table className="w-full min-w-[32rem] text-left tabular-nums">
            <thead className="text-sm text-muted-foreground">
              <tr>
                {["Room", "Sensor on the face", "After correction", "Thermometer"].map((h) => (
                  <th key={h} scope="col" className="px-3 pb-3 font-medium">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {readings.map((r) => (
                <tr key={`${r.room}-${r.face}`} className="border-t">
                  <td className="px-3 py-3">{r.room.toFixed(1)}</td>
                  <td className="px-3 py-3">{r.face.toFixed(1)}</td>
                  <td className="px-3 py-3 font-semibold">{bodyTemperature(r.face, r.room).toFixed(1)}</td>
                  <td className="px-3 py-3">{r.real.toFixed(1)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      <Section title="One call from C.">
        <Code label="Reading body temperature in C">{`#include <omron_D6T8L09.h>

float temp = D6T8L09_GetTemp(3); // samples a few times, returns °C`}</Code>
      </Section>
    </ProjectPage>
  )
}
