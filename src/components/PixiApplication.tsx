import { Application } from "@pixi/react";

const PixiApplication = ({ children }: { children: React.ReactNode }) => (
	<Application autoStart sharedTicker background={"white"}>
		<pixiContainer>{children}</pixiContainer>
	</Application>
);
export default PixiApplication;
