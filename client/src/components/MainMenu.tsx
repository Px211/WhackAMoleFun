import { Button } from "./ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { useWhackAMole } from "../lib/stores/useWhackAMole";
import { useAudio } from "../lib/stores/useAudio";

export default function MainMenu() {
  const { startGame } = useWhackAMole();
  const { toggleMute, isMuted } = useAudio();

  return (
    <div className="flex items-center justify-center w-full h-full bg-black bg-opacity-50">
      <Card className="w-96 bg-white shadow-2xl">
        <CardHeader className="text-center">
          <CardTitle className="text-3xl font-bold text-gray-800">
            🦫 打地鼠遊戲
          </CardTitle>
          <p className="text-gray-600 mt-2">點擊地鼠來獲得分數！</p>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="bg-gray-100 p-4 rounded-lg text-sm text-gray-700">
            <h3 className="font-bold mb-2">遊戲規則：</h3>
            <ul className="space-y-1">
              <li>• 灰色地鼠：3分</li>
              <li>• 藍色地鼠：6分</li>
              <li>• 彩色地鼠：8分</li>
              <li>• 第一關：50分過關</li>
              <li>• 第二關：100分過關</li>
              <li>• 第三關：限時累積分數</li>
              <li>• 每關時間：30秒</li>
            </ul>
          </div>
          <Button 
            onClick={startGame} 
            className="w-full bg-green-500 hover:bg-green-600 text-white font-bold py-3"
          >
            開始遊戲
          </Button>
          <Button 
            onClick={toggleMute} 
            variant="outline" 
            className="w-full"
          >
            {isMuted ? "🔇 音效已關閉" : "🔊 音效已開啟"}
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
