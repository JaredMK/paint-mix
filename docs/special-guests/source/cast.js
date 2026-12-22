import {trio} from './models/trio.js'
import {early} from './models/early.js'
import {mid} from './models/mid.js'
import {late} from './models/late.js'
export const cast=n=>n<3?trio(n):n<6?early(n):n<9?mid(n):late(n)
