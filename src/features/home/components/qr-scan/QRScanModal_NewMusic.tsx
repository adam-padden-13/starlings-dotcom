import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogTitle,
} from "@/shadcn-components/ui/dialog"
import { useState } from "react"
import { Button } from "@/shadcn-components/ui/button"
import { RiAppleLine, RiSpotifyLine } from "@remixicon/react"
import { useNavigate } from "react-router"
import ARTWORK from "@/assets/STARLINGS_YACHT_1x1.png"
import bandcampLogo from "@/assets/bandcamp.svg"

const QRScanModal_NewMusic = () => {
  const [open, setOpen] = useState(true)
  const navigate = useNavigate()

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent
        showCloseButton={false}
        onInteractOutside={() => {
          navigate("/")
          setOpen(false)
        }}
      >
        <div className="mx-auto">
          <DialogTitle className="pb-2 text-center text-2xl">
            NEW RELEASE
          </DialogTitle>
          <img
            src={ARTWORK}
            alt="Starlings show poster. Show details: Friday, November 13th at Orchid Theatre in Ferndale, MI. WSG/ Masha Marjieh band & Pia the band"
            className="max-w-70 self-center"
          />
        </div>
        <DialogFooter>
          <section className="flex w-full flex-col gap-4">
            <section className="flex flex-row justify-center gap-2">
              <a
                target="_blank"
                href="https://open.spotify.com/track/5IufSG60YTJhESzb6NrSKQ?si=2b22f079b40a4c3c"
              >
                <RiSpotifyLine size={30} />
              </a>
              <a
                target="_blank"
                href="https://music.apple.com/us/album/yacht/6830521174?i=6830521175"
              >
                <RiAppleLine size={30} />
              </a>
              <a
                target="_blank"
                href="https://starlings-detroit.bandcamp.com/track/yacht"
              >
                <img src={bandcampLogo} alt="Bandcamp" className="w-7" />
              </a>
            </section>
            <section className="flex">
              <Button
                className="mx-auto"
                variant="outline"
                onClick={() => {
                  navigate("/")
                  setOpen(false)
                }}
              >
                Close
              </Button>
            </section>
          </section>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

export default QRScanModal_NewMusic
