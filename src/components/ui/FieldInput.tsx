import { Eye, EyeOff } from 'lucide-react-native'
import { useState } from 'react'
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native'
import { FieldInputProps } from '../../types/form.type'

export default function FieldInput({placeholder, Icon, inputRef, error, value, secureTextEntry, KeyboardType, returnKeyType, autoCapitalize, onSubmitEditing, onFocus, onChangeText}:FieldInputProps) {
    const [showPassword, setShowPassword] = useState(false)
  return (
    <View style={styles.fieldWrapper}>

    <View style={styles.fieldContainer}>
        {Icon && 
            <View style={{ padding: 12 }}>
                <Icon size={20} color="#717783" />
            </View>
        }
          
          <TextInput
            ref={inputRef}
            style={[styles.input, error ? styles.inputError : null]}
            placeholder={placeholder}
            value={value}
            secureTextEntry={!showPassword}
            keyboardType={KeyboardType}
            returnKeyType={returnKeyType}
            autoCapitalize={autoCapitalize}
            autoCorrect={false}
            onFocus={onFocus}
            placeholderTextColor={"#a8b1c3"}
            onSubmitEditing={onSubmitEditing}
            onChangeText={onChangeText}
            />
            { secureTextEntry &&

            <TouchableOpacity onPress={() => setShowPassword(p => !p)} style={{ padding: 12 }}>
              {showPassword
                ? <EyeOff size={18} color="#94A3B8" />
                : <Eye size={18} color="#94A3B8" />
              }
            </TouchableOpacity>
            }
    </View>
        {error ? <Text style={styles.errorText}>{error}</Text> : null}
            </View>
  )
}

const styles = StyleSheet.create({
    fieldWrapper: {marginBottom: 20},
    fieldContainer: { backgroundColor: '#ffffff', borderRadius: 16, padding: 4, flexDirection: 'row', alignItems: 'center', borderWidth: 1, borderColor: '#eceef0' },
    input: { flex: 1, height: 50, fontSize: 16, color: '#242121' },
    inputError: {
        borderColor: '#EF4444',
        backgroundColor: '#FEF2F2'
    },
    errorText: {
        color: '#EF4444',
        fontSize: 12,
        marginTop: 4,
        marginLeft: 2
    }

})