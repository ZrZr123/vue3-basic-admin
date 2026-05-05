type CardDataType = {
    title: string;
    extraValue: number | string;
    extraTitle: string;
    value: number;
    icon: string;
    prefix: string;
    suffix: string;
};

export const cardListData: CardDataType[] = [
    {
        title: "今日收益",
        value: 10500,
        extraTitle: "总收�?,
        extraValue: 17500,
        prefix: "¥",
        suffix: "",
        icon: "svg-money"
    },
    {
        title: "今日访问�?,
        value: 16800,
        extraTitle: "总访问量",
        extraValue: 130845,
        prefix: "",
        suffix: "�?,
        icon: "svg-view"
    },
    {
        title: "待发�?,
        value: 626,
        extraTitle: "订单�?,
        extraValue: 1679,
        prefix: "",
        suffix: "�?,
        icon: "svg-deliver"
    },
    {
        title: "好评�?,
        value: 98,
        extraTitle: "同期对比",
        extraValue: "+3.25%",
        prefix: "",
        suffix: "%",
        icon: "svg-good"
    }
];

