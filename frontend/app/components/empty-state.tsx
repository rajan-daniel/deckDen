import { Icon, type IconName } from "./icons";

type Props = {
  title: string;
  icon?: IconName;
};

export function EmptyState({ title, icon = "cards" }: Props) {
  return (
    <div className="flex flex-col items-center gap-2 px-6 text-center">
      <Icon name={icon} className="h-7 w-7 text-neutral-600" strokeWidth={1.5} />
      <p className="text-sm text-neutral-500">{title}</p>
    </div>
  );
}
