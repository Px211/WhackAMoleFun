import { Button } from "./ui/button";
import { Card, CardContent } from "./ui/card";
import { useWhackAMole } from "../lib/stores/useWhackAMole";
import { Pause } from "lucide-react";

export default function GameUI() {
  const { score, timeLeft, level, targetScore, pauseGame } = useWhackAMole();

  const getTargetScoreText = () => {
    if (level === 1) return "目標：50分";
    if (level === 2) return "目標：100分";
    return "最終關：盡力得分！";
  };

  return (
    <div className="absolute top-4 left-4 right-4 pointer-events-none">
      <div className="flex justify-between items-start">
        {/* Score and Level Info */}
        <Card className="bg-white bg-opacity-95 shadow-lg pointer-events-auto">
          <CardContent className="p-4">
            <div className="text-center space-y-2">
              <div className="text-2xl font-bold text-gray-800">
                第 {level} 關
              </div>
              <div className="text-xl font-semibold text-blue-600">
                分數: {score}
              </div>
              <div className="text-sm text-gray-600">
                {getTargetScoreText()}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Timer and Pause */}
        <Card className="bg-white bg-opacity-95 shadow-lg pointer-events-auto">
          <CardContent className="p-4">
            <div className="flex items-center space-x-4">
              <div className="text-center">
                <div className="text-lg font-bold text-red-600">
                  {timeLeft}s
                </div>
                <div className="text-xs text-gray-600">剩餘時間</div>
              </div>
              <Button
                onClick={pauseGame}
                variant="outline"
                size="sm"
                className="p-2"
              >
                <Pause size={16} />
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
