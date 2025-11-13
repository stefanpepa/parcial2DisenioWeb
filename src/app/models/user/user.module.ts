export class User {
    id: number = 0
    name: string = ''
    userName: string = ''

    constructor(id?: number, name?: string, userName?: string) {
        this.id = id ?? 0
        this.name = name ?? ''
        this.userName = userName ?? ''
    }
}