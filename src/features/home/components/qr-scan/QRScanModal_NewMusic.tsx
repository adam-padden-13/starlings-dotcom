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
import { YACHT } from "@/app/constants/urls"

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
              <a target="_blank" href={YACHT.spotify}>
                <RiSpotifyLine size={30} />
              </a>
              <a target="_blank" href={YACHT.appleMusic}>
                <RiAppleLine size={30} />
              </a>
              <a target="_blank" href={YACHT.bandcamp}>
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
