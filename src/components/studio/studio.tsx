"use client";

import Image from "next/image";
import type { CSSProperties } from "react";
import { useState } from "react";

import { Button } from "@/components/ui/button";

import { guitars, palettes, shots } from "./instruments-data";
import type { Guitar } from "./instruments-data";
import { Performance } from "./performance";

import s from "./instruments.module.css";

type LightStyle = CSSProperties & { "--light": string };

const initialLight =
  palettes.find(({ name }) => name === "Gold") ?? palettes[0];

const initialModel = guitars.find(({ id }) => id === "striped") ?? guitars[0];

export const Studio = () => {
  const [model, setModel] = useState<Guitar>(initialModel);

  const [lighting, setLighting] =
    useState<(typeof palettes)[number]>(initialLight);

  const [shot, setShot] = useState<(typeof shots)[number]>("Wide");
  const { name: palette, hex: light } = lighting;
  const style: LightStyle = { "--light": light };
  const { id: file, label: name } = model;

  return (
    <div
      className="gap-x-cell phone:flex phone:flex-col phone:gap-5 grid grid-cols-[24%_1fr] items-stretch gap-y-7 [&_fieldset]:min-w-0 [&_fieldset]:border-0"
      data-palette={palette}
      style={style}
    >
      <fieldset aria-label="Guitar model" className={s.setlist}>
        {guitars.map((guitar, i) => (
          <button
            type="button"
            key={guitar.id}
            aria-pressed={guitar === model}
            onClick={() => {
              setModel(guitar);
            }}
          >
            <span>0{i + 1}</span>
            {guitar.label}
          </button>
        ))}
      </fieldset>
      <figure className={s.shot} data-shot={shot} data-model={file}>
        <div className={s.camera}>
          {guitars.map(({ id, label }) => (
            <div key={id} className="relative" hidden={file !== id}>
              <Image
                className="block h-auto w-full"
                src={`/studio/${id}.webp`}
                alt={`${label} electric guitar`}
                width={1800}
                height={720}
                unoptimized
              />
              <div className={s.rim} data-model={id} />
            </div>
          ))}
        </div>
        <Performance model={model} light={light} />
        <figcaption aria-live="polite">
          {name} <span>/</span> {palette}
        </figcaption>
      </figure>
      <div className={s.controls}>
        <fieldset className={s.lights} aria-label="Lighting">
          <strong>Lighting</strong>
          <div>
            {palettes.map((color) => {
              const swatch: LightStyle = { "--light": color.hex };

              return (
                <button
                  type="button"
                  key={color.name}
                  data-palette={color.name}
                  style={swatch}
                  aria-label={color.name}
                  title={color.name}
                  aria-pressed={lighting === color}
                  onClick={() => {
                    setLighting(color);
                  }}
                />
              );
            })}
          </div>
        </fieldset>
        <fieldset aria-label="Camera">
          <strong>Camera</strong>
          <div>
            {shots.map((label) => (
              <Button
                variant="camera"
                key={label}
                aria-pressed={shot === label}
                onClick={() => {
                  setShot(label);
                }}
              >
                {label}
              </Button>
            ))}
          </div>
        </fieldset>
      </div>
    </div>
  );
};
