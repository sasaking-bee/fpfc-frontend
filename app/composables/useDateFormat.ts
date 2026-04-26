export const useDateFormat = () => {
  const getDayOfWeek = (dateStr: string): string => {
    if (!dateStr) return ''
    const cleanDate = dateStr.replace(/\./g, '-')
    const dateObj = new Date(cleanDate)
    
    if (isNaN(dateObj.getTime())) return ''

    const days = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT']
    return days[dateObj.getDay()] || ''
  }

  return {
    getDayOfWeek
  }
}