interface InputErrorProps {
  msg: string | undefined;
}

export function InputError(props: InputErrorProps) {
  return <div className="text-red-500 text-xs">{props?.msg}</div>;
}
