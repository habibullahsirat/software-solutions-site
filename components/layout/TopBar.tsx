import { Mail, MapPin, Phone } from "lucide-react";
import Container from "../ui/Container";
import SocialIcon from "../ui/SocialIcons";

type Props = { phone?: string; email?: string; address?: string };

export default function TopBar({
  phone = "+1 (555) 123-4567",
  email = "hello@texvian.com",
  address = "245 Market Street, San Francisco",
}: Props) {
  return (
    <div className="hidden bg-[#0b1020] text-xs text-slate-300 md:block">
      <Container className="flex h-10 items-center justify-between">
        <div className="flex items-center gap-6">
          <span className="flex items-center gap-2"><Phone className="h-3.5 w-3.5 text-blue-400" />{phone}</span>
          <span className="flex items-center gap-2"><Mail className="h-3.5 w-3.5 text-blue-400" />{email}</span>
          <span className="hidden items-center gap-2 lg:flex"><MapPin className="h-3.5 w-3.5 text-blue-400" />{address}</span>
        </div>
        <div className="flex items-center gap-4">
          {(["facebook", "twitter", "linkedin", "instagram"] as const).map((n) => (
            <a key={n} href="#" aria-label={n} className="transition-colors hover:text-white"><SocialIcon name={n} className="h-3.5 w-3.5" /></a>
          ))}
        </div>
      </Container>
    </div>
  );
}
