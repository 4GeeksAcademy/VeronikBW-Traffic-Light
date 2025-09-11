import { useState } from "react";

const Home = () => {
	const [on, setOn] = useState("onClick")

	const changeColor = (color) => {
		setOn(color)
	}

	return (
		<>
			<div className="container">
				<div className="stick"></div>
				<div className="box">
					<div className={
						`red ${on == "red" ? "light-on" : " "}`}
						onClick={() => changeColor("red")
						}
					></div>
					<div className={
						`yellow ${on == "yellow" ? "light-on" : " "}`}
						onClick={() => changeColor("yellow")}
						></div>
					<div className={
						`green ${on == "green" ? "light-on" : ""}`}
						onClick={() => changeColor("green")}
						></div>
				</div>
			</div>
		</>
	);
};

export default Home;