import styled from "@emotion/styled";
import { css } from "@emotion/react";

const centerLayout = css`
    text-align: center;
    margin-top: 80px;
    `;

const baseButtonStyle = css`
    padding: 10px 20px;
    border-radius: 8px;
    font-weight: bold;
    margin: 8px;
    background: transparent;
    cursor: pointer;
    `;

const Wrapper = styled.div`
    ${centerLayout}
    `;

const Title = styled.h1`
    color: pink;
    `;

const Name = styled.h2`
    color: blue;
    `;

const BaseButton = styled.button`
    ${baseButtonStyle}
    `;

const PrimaryButton = styled(BaseButton)`
    border: 2px solid blue;
    color: blue;
    `;
const DangerButton = styled(BaseButton)`
    border: 2px solid red;
    color: red;
    `;

export function Emotion(){
    return(
        <Wrapper>
            <Title>Selamat datang dipelajaran CSS-in-JS</Title>
            <Name>JayJay</Name>
            <PrimaryButton>Lanjut Belajar!</PrimaryButton>
            <DangerButton>Kembali</DangerButton>
        </Wrapper>
    );
}