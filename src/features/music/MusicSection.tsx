import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/shadcn-components/ui/card"
import tryHardTownArtwork from "@/assets/try-hard-town-ep.png"
import yachtArtwork from "@/assets/STARLINGS_YACHT_1x1.png"
import tryToArtwork from "@/assets/try-to-acoustic.png"
import { TRY_HARD_TOWN_EP, TRY_TO_ACOUSTIC, YACHT } from "@/app/constants/urls"
import StreamPopover from "./StreamPopover"
import EmbeddedAudioPlayer from "../audio-player/embedded-audio-player/EmbeddedAudioPlayer"
import MusicCarousel from "./MusicCarousel"

const MusicSection = () => {
  return (
    <section className="flex w-full flex-col items-center gap-6">
      <h2 className="self-center text-4xl">MUSIC</h2>
      <MusicCarousel />
      {/* BELOW ONLY DISPLAYS ON DESKTOP */}
      <section className="grid w-full grid-cols-2 grid-rows-2 items-center justify-center gap-6 max-md:hidden">
        <Card className="w-full shadow-md dark:shadow-sm dark:shadow-gray-400">
          <img
            src={yachtArtwork}
            alt="Yacht - Single"
            className="max-w-100 self-center pt-4"
          />
          <CardHeader className="text-center">
            <CardTitle>YACHT - Single</CardTitle>
            <CardDescription>2026</CardDescription>
          </CardHeader>
          <CardFooter className="flex w-full justify-center gap-4">
            <StreamPopover
              spotify={YACHT.spotify}
              appleMusic={YACHT.appleMusic}
              bandcamp={YACHT.bandcamp}
            />
          </CardFooter>
        </Card>
        <Card className="w-full shadow-md dark:shadow-sm dark:shadow-gray-400">
          <img
            src={tryHardTownArtwork}
            alt="Try Hard Town EP"
            className="max-w-100 self-center pt-4"
          />
          <CardHeader className="text-center">
            <CardTitle>Try Hard Town E.P.</CardTitle>
            <CardDescription>2025</CardDescription>
          </CardHeader>
          <CardFooter className="flex w-full justify-center gap-4">
            <StreamPopover
              spotify={TRY_HARD_TOWN_EP.spotify}
              appleMusic={TRY_HARD_TOWN_EP.appleMusic}
              bandcamp={TRY_HARD_TOWN_EP.bandcamp}
            />
          </CardFooter>
        </Card>
        <Card className="w-full shadow-md dark:shadow-sm dark:shadow-gray-400">
          <img
            src={tryToArtwork}
            alt="Try To (Have a Good Time) artwork"
            className="max-w-100 self-center pt-4"
          />
          <CardHeader className="text-center">
            <CardTitle>Try To (Have a Good Time) - Acoustic single</CardTitle>
            <CardDescription>2025</CardDescription>
          </CardHeader>
          <CardFooter className="flex w-full justify-center gap-4">
            <StreamPopover
              spotify={TRY_TO_ACOUSTIC.spotify}
              appleMusic={TRY_TO_ACOUSTIC.appleMusic}
              bandcamp={TRY_TO_ACOUSTIC.bandcamp}
            />
          </CardFooter>
        </Card>
      </section>
      <EmbeddedAudioPlayer />
    </section>
  )
}

export default MusicSection
