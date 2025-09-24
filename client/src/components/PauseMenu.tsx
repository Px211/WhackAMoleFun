import { Button } from "./ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { useWhackAMole } from "../lib/stores/useWhackAMole";

export default function PauseMenu() {
  const { resumeGame, backToMenu } = useWhackAMole();

  return (
    <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-75 z-50">
      <Card className="w-80 bg-white shadow-2xl">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl font-bold text-gray-800">
            遊戲暫停
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <Button 
            onClick={resumeGame} 
            className="w-full bg-green-500 hover:bg-green-600 text-white font-bold py-3"
          >
            繼續遊戲
          </Button>
          <Button 
            onClick={backToMenu} 
            variant="outline"
            className="w-full py-3"
          >
            回主畫面
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
