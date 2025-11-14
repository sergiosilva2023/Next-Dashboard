import { Euro } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";

export function Sales() {
  return (
    <Card className="flex-1">
      <CardHeader>
        <div className="flex items-center justify-center">
          <CardTitle className="text-lg sm:text-xl text-gray-800">
            Últimos Clientes
          </CardTitle>
          <Euro className="ml-auto w-4 h-4" />
        </div>
        <CardDescription>
          Últimos clientes nas últimas 24 horas.
        </CardDescription>
      </CardHeader>

      <CardContent>
        <article className="flex items-center gap-2 border-b py-2">
          <Avatar className="w-8 h-8">
            <AvatarImage src="https://avatars.githubusercontent.com/u/150628460?v=4"/>
            <AvatarFallback>DV</AvatarFallback>
          </Avatar>
          <div>
            <p className="text-sm sm:text-base font-semibold">DevSSilva</p>
            <span className="text-[12px] sm:text-sm text-gray-400">devssilva@mail.pt</span>
          </div>
        </article>

        <article className="flex items-center gap-2 border-b py-2">
          <Avatar className="w-8 h-8">
            <AvatarImage src="https://avatars.githubusercontent.com/u/150628460?v=4"/>
            <AvatarFallback>DV</AvatarFallback>
          </Avatar>
          <div>
            <p className="text-sm sm:text-base font-semibold">DevSSilva</p>
            <span className="text-[12px] sm:text-sm text-gray-400">devssilva@mail.pt</span>
          </div>
        </article>

        <article className="flex items-center gap-2 border-b py-2">
          <Avatar className="w-8 h-8">
            <AvatarImage src="https://avatars.githubusercontent.com/u/150628460?v=4"/>
            <AvatarFallback>DV</AvatarFallback>
          </Avatar>
          <div>
            <p className="text-sm sm:text-base font-semibold">DevSSilva</p>
            <span className="text-[12px] sm:text-sm text-gray-400">devssilva@mail.pt</span>
          </div>
        </article>
      </CardContent>

    </Card>
  );
}
