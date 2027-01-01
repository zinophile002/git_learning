
def calc(a,b,operators):
    if operators == '+':
        return a + b
    elif operators == '-':
        return a - b
    elif operators == '*':
        return a * b
    elif operators == "/" :
        return a / b
          
    else:
       print("invalid")
result=(calc(2,3,"+"))
print(result)
print("hi")
