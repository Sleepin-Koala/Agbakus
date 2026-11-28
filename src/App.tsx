import "./App.css";
import Leftbar from "./components/leftbar";
import Rightbar from "./components/rightbar";
import Viewport from "./components/viewport/viewport";
import { useWorkState } from "./store/Module";

export default function MainScreen() {
  const work = useWorkState();


    return (
        <div className="flex flex-col h-screen w-screen">
            {/* <Upbar/> */}
                <div className="flex flex-1 min-h-0">
                    <Leftbar module={work}/>
                    <Viewport/>
                    <Rightbar/>
                </div>
            {/* <StatusBar/> */}
        </div>
    )
}
