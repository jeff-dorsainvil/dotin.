import { Button } from "@/components/ui/button";
import { Camera } from "lucide-react";
import html2canvas from "html2canvas";

interface CameraButtonProps {
  habitId: number;
}

export default function CameraButton({ habitId }: CameraButtonProps) {
  const captureHabitProgress = async () => {
    const habitElement = document.querySelector(`[data-habit-id="${habitId}"]`);
    if (habitElement) {
      const cameraButton = habitElement.querySelector(".camera-button");
      if (cameraButton) {
        cameraButton.classList.add("hidden");
      }

      const scale = 2; // Increase this for higher resolution
      const canvas = await html2canvas(habitElement as HTMLElement, {
        scale: scale,
        logging: false,
        useCORS: true,
        allowTaint: true,
        backgroundColor: null,
      });

      // Create a new canvas with padding
      const paddedCanvas = document.createElement("canvas");
      const ctx = paddedCanvas.getContext("2d");
      const padding = 20 * scale; // 20px padding, scaled
      paddedCanvas.width = canvas.width + padding * 2;
      paddedCanvas.height = canvas.height + padding * 2;

      if (ctx) {
        // Fill with background color
        ctx.fillStyle = "#0d1117"; // Background color
        ctx.fillRect(0, 0, paddedCanvas.width, paddedCanvas.height);

        // Draw the original canvas onto the padded canvas
        ctx.drawImage(canvas, padding, padding);

        const image = paddedCanvas
          .toDataURL("image/png")
          .replace("image/png", "image/octet-stream");
        const link = document.createElement("a");
        link.download = `habit-${habitId}-progress.png`;
        link.href = image;
        link.click();
      }

      if (cameraButton) {
        cameraButton.classList.remove("hidden");
      }
    }
  };

  return (
    <Button
      onClick={captureHabitProgress}
      variant="outline"
      size="icon"
      className="camera-button h-8 w-8"
    >
      <Camera className="h-4 w-4" />
    </Button>
  );
}
