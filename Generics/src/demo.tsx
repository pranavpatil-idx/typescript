const randomElement = <T,> (list: T[]): T => {
    const randomIdx = Math.floor(Math.random() * list.length);
    return list[randomIdx];
}