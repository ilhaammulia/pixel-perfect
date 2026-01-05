import {useEffect, useState} from 'react'
import {Button} from "./components/button";
import {NavigationItem} from "./components/navigation";

type PageItem = {
    number: number;
    isChecked: boolean;
}

function App() {
    const [pages, setPages] = useState<PageItem[]>([
        {number: 1, isChecked: false},
        {number: 2, isChecked: false},
        {number: 3, isChecked: false},
        {number: 4, isChecked: false},
    ]);

    const allChecked = pages.every((p) => p.isChecked);

    useEffect(() => {
        console.log(pages)
    }, [pages])

    const handleChangePage = (number: number, value: boolean, isAll: boolean = false) => {
        setPages((prevPages) =>
            isAll
                ? prevPages.map((page) => ({
                    ...page,
                    isChecked: value,
                }))
                : prevPages.map((page) =>
                    page.number === number
                        ? {...page, isChecked: value}
                        : page
                )
        );
    };

    return (
        <div className="mx-auto mt-[85px] w-fit px-[10px] shadow-[0_4px_12px_0_#1414141F]">
            <div className="py-[15px] pl-[22px] pr-[15px]">
                <NavigationItem className="flex justify-between items-center py-2 w-[370px] text-sm"
                    isChecked={allChecked} onCheckedChange={() => handleChangePage(0, !allChecked, true)}>All pages</NavigationItem>
                <div className="flex flex-col items-center border-y-[1px] border-[#EEEEEE] mt-2 py-2">
                    {pages.map((page) => (
                        <NavigationItem key={page.number} isChecked={page.isChecked}
                            className="flex justify-between items-center py-2 w-[370px] text-sm"
                            onCheckedChange={(val) => handleChangePage(page.number, val)}>Page {page.number}</NavigationItem>
                    ))}
                </div>
                <Button className="w-full mt-4 mb-1">Done</Button>
            </div>
        </div>
    )
}

export default App
