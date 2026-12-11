import type { ComponentProps } from "react";

type TextFieldProps = ComponentProps<"input"> & {
  label: string;
  id: string;
};

export default function TextField({ label, id, ...props }: TextFieldProps) {
  return (
    <>
      <label htmlFor={id} className="visually-hidden">
        {label}
      </label>
      <input {...props} id={id} className="textbox" />
    </>
  );
}
