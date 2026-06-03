import { HomePage } from "@/components/home";
import { PreloaderGate } from "@/components/preloader";
import { SmoothScrollProvider } from "@/components/scroll";

export default function Page() {
  return (
    <PreloaderGate>
      <SmoothScrollProvider>
        <HomePage />
      </SmoothScrollProvider>
    </PreloaderGate>
  );
}
