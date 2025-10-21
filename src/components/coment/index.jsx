import React from "react";
import styled from "styled-components";
import "@fontsource-variable/lexend-deca";

const BaseStyle = styled.div`
  font-family: "Lexend Deca Variable", sans-serif;
  color: #f2f2f2;
`;

const Cart = styled.div`
  display: flex;
  flex-direction: column;
  width: 100%;
  max-width: 940px;
  height: 500px;
  margin-left: auto;
  margin-right: auto;
  padding-left: 20px;
  padding-right: 20px;
`;

const Cart1 = styled.div`
  width: 100%;
  max-width: 307px;
  background-color: #e28625;
  padding: 48px;
  border-radius: 10px;
`;

const Img = styled.img`
  padding-bottom: 35px;
`;

const Title = styled.h1`
  text-transform: uppercase;
  font-size: 40px;
  line-height: 1;
  padding-bottom: 25px;
  font-weight: 700;
`;

const Text = styled.p`
  font-size: 15px;
  line-height: 1.8;
  padding-bottom: 85px;
  font-weight: 400;
`;
const Link = styled.a`
  width: 146px;
  text-decoration: none;
  padding: 32px 11px;
  border-radius: 50%;
  background-color: #f2f2f2;
  color: #e28625;
`;

function Header() {
  return (
    <BaseStyle>
      <Cart>
        <Cart1>
          <Img src="./cart1.svg" alt="Car icon" />
          <Title>Sedans</Title>
          <Text>
            Choose a sedan for its affordability and excellent fuel economy.
            Ideal for cruising in the city or on your next road trip.
          </Text>
          <Link>Learn More</Link>
        </Cart1>
      </Cart>
    </BaseStyle>
  );
}

export default Header;
