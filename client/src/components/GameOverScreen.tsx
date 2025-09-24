import { Button } from "./ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { useWhackAMole } from "../lib/stores/useWhackAMole";

export default function GameOverScreen() {
  const { score, level, targetScore, backToMenu, restartGame, gameResult } = useWhackAMole();

  const isSuccess = gameResult === 'success';
  const isFailed = gameResult === 'failed';

  return (
    <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-75 z-50">
      <Card className="w-96 bg-white shadow-2xl">
        <CardHeader className="text-center">
          <CardTitle className={`text-3xl font-bold ${
            isSuccess ? 'text-green-600' : isFailed ? 'text-red-600' : 'text-blue-600'
          }`}>
            {isSuccess && '🎉 恭喜過關！'}
            {isFailed && '😞 挑戰失敗'}
            {gameResult === 'completed' && '🏆 遊戲完成！'}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="bg-gray-100 p-4 rounded-lg text-center">
            <div className="text-2xl font-bold text-gray-800 mb-2">
              最終分數: {score}
            </div>
            {level <= 2 && (
              <div className="text-sm text-gray-600">
                目標分數: {targetScore} | 當前關卡: {level}
              </div>
            )}
            {level === 3 && (
              <div className="text-sm text-gray-600">
                第三關完成！
              </div>
            )}
          </div>
          
          {isFailed && (
            <div className="text-center text-red-600 text-sm">
              未達到過關分數，再試一次吧！
            </div>
          )}

          {isSuccess && level < 3 && (
            <div className="text-center text-green-600 text-sm">
              準備進入下一關！
            </div>
          )}

          <div className="space-y-2">
            {(isFailed || gameResult === 'completed') && (
              <Button 
                onClick={restartGame} 
                className="w-full bg-blue-500 hover:bg-blue-600 text-white font-bold py-3"
              >
                重新開始
              </Button>
            )}
            
            {isSuccess && level < 3 && (
              <Button 
                onClick={restartGame} 
                className="w-full bg-green-500 hover:bg-green-600 text-white font-bold py-3"
              >
                下一關
              </Button>
            )}
            
            <Button 
              onClick={backToMenu} 
              variant="outline"
              className="w-full py-3"
            >
              回主畫面
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
