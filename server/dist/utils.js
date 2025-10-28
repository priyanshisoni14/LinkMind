export function generateHash(len) {
    let options = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
    let length = options.length;
    let answer = "";
    for (let i = 0; i < len; i++) {
        let index = Math.floor(Math.random() * length);
        answer += options[index];
    }
    return answer;
}
//# sourceMappingURL=utils.js.map